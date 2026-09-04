import sys
import unittest
from pathlib import Path

import requests


sys.path.insert(0, str(Path(__file__).parent))
import import_csdn_posts as importer


class ImportCsdnPostsTests(unittest.TestCase):
    def test_sanitize_filename_removes_windows_unsafe_characters(self):
        self.assertEqual(
            importer.sanitize_filename('C#: 入门/笔记?*<>|"'),
            "C# 入门笔记",
        )

    def test_sanitize_article_html_removes_active_content(self):
        source = """
        <div id="content_views">
          <h2 onclick="steal()">标题</h2>
          <h2><a name="section_1"></a>小节</h2>
          <p>\t缩进文本</p>
          <script>alert(1)</script>
          <a href="javascript:alert(1)">危险链接</a>
          <pre><code class="language-cpp">int main() { return 0; }</code></pre>
          <img data-src="https://example.com/a.png" onerror="steal()">
        </div>
        """
        source = source.replace("标题</h2>", "标题</h2>" + "   ")

        html = importer.extract_and_sanitize_article_html(
            source,
            lambda url: "/static/images/csdn/test/a.png",
        )

        self.assertNotIn("<script", html)
        self.assertNotIn("onclick", html)
        self.assertNotIn("onerror", html)
        self.assertNotIn("javascript:", html)
        self.assertIn('class="language-cpp"', html)
        self.assertIn('src="/static/images/csdn/test/a.png"', html)
        self.assertIn('<a name="section_1">', html)
        self.assertFalse(any(line.endswith((" ", "\t")) for line in html.splitlines()))
        self.assertNotIn("\r", html)
        self.assertNotIn("\t", html)

    def test_insert_post_entries_is_idempotent_by_source_url(self):
        source = """import { Post } from '../types';

export const posts: Post[] = [
  {
    id: 'existing',
    title: '已有文章',
    sourceUrl: 'https://blog.csdn.net/qq_34060370/article/details/1',
    category: 'tech'
  }
];
"""
        entry = """  {
    id: 'csdn-1',
    sourceUrl: 'https://blog.csdn.net/qq_34060370/article/details/1'
  },"""

        updated, inserted = importer.insert_post_entries(source, [entry])

        self.assertEqual(inserted, 0)
        self.assertEqual(updated, source)

    def test_insert_post_entries_adds_new_entries_after_array_open(self):
        source = "export const posts: Post[] = [\n];\n"
        entry = "  { id: 'csdn-2', sourceUrl: 'https://example.com/2' },"

        updated, inserted = importer.insert_post_entries(source, [entry])

        self.assertEqual(inserted, 1)
        self.assertIn("export const posts: Post[] = [\n  { id: 'csdn-2'", updated)

    def test_http_session_retries_transient_csdn_failures(self):
        session = importer.make_session()

        retry = session.get_adapter("https://").max_retries
        self.assertGreaterEqual(retry.total, 3)
        self.assertIn(521, retry.status_forcelist)

    def test_decode_html_prefers_utf8_for_csdn_pages_without_charset(self):
        response = requests.Response()
        response._content = "游戏设计-思维导图".encode("utf-8")
        response.headers["Content-Type"] = "text/html"

        self.assertEqual(importer.decode_csdn_html(response), "游戏设计-思维导图")

    def test_select_candidates_can_target_one_article(self):
        selected = importer.select_candidates("123073868", None)

        self.assertEqual(selected, [("游戏设计", "123073868")])

    def test_replace_post_entries_updates_matching_source_url(self):
        source = """export const posts: Post[] = [
  {
    id: 'csdn-3',
    title: '乱码',
    sourceUrl: 'https://example.com/3'
  },
];
"""
        entry = """  {
    id: 'csdn-3',
    title: '正确标题',
    sourceUrl: 'https://example.com/3'
  },"""

        updated, replaced = importer.replace_post_entries(source, [entry])

        self.assertEqual(replaced, 1)
        self.assertIn("title: '正确标题'", updated)
        self.assertNotIn("title: '乱码'", updated)

    def test_apply_collection_metadata_groups_existing_imported_posts(self):
        source = """export const posts: Post[] = [
  {
    id: 'csdn-108910980',
    title: 'Java用数组简单实现堆',
    mdFile: '/static/posts/example.md',
    sourceUrl: 'https://blog.csdn.net/qq_34060370/article/details/108910980'
  },
];
"""

        updated, changed = importer.apply_collection_metadata(source)

        self.assertEqual(changed, 1)
        self.assertIn('series: "数据结构与算法"', updated)
        self.assertEqual(updated.count('series: "数据结构与算法"'), 1)


if __name__ == "__main__":
    unittest.main()
