<h3><a></a>引入</h3>

<p>随手笔记&#xff0c;以防忘记&#xff0c;写得不好&#xff0c;请见谅<br>
个人理解</p>

<ol><li>每次找出权值最小的边&#xff0c;得到两个端点</li>
<li>通过并查集&#xff0c;判断这两个端点是否有同一个父亲&#xff0c;是否构成回路</li>
<li>不是就合并在一起</li>
<li>如此循环找下一条权值最小的边&#xff0c;直至循环m条边</li>
</ol>

<h3><a></a>代码</h3>

<p>1.用领接表的实现</p>

<pre><code class="language-java"><span>package</span> eight<span>.</span>one最小生成树<span>;</span>

<span>import</span> java<span>.</span>util<span>.</span>Arrays<span>;</span>
<span>import</span> java<span>.</span>util<span>.</span>Comparator<span>;</span>
<span>import</span> java<span>.</span>util<span>.</span>Scanner<span>;</span>

<span>public</span> <span>class</span> <span>C1Krusal</span> <span>{</span>
    <span>static</span> <span>int</span> parent<span>[</span><span>]</span><span>;</span><span>// 父亲节点&#xff0c;为了并查集</span>
    <span>static</span> Edge edge<span>[</span><span>]</span><span>;</span><span>// 边集合&#xff0c;领接矩阵</span>
    <span>static</span> <span>class</span> <span>Edge</span><span>{</span>
        <span>int</span> u<span>;</span>
        <span>int</span> v<span>;</span>
        <span>int</span> w<span>;</span>
    <span>}</span>
    <span>static</span> <span>int</span> n<span>,</span> m<span>;</span><span>// 顶点和边</span>
    <span>// 主要算法</span>
    <span>public</span> <span>static</span> <span>void</span> <span>Kural</span><span>(</span><span>)</span><span>{</span>
        <span>// 初始化parent值</span>
        <span>// 先默认每个节点的父亲是自己</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>1</span><span>;</span> i <span>&lt;</span> parent<span>.</span>length<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            parent<span>[</span>i<span>]</span> <span>&#61;</span> i<span>;</span>
        <span>}</span>
        <span>// 给edge边集合以边值排序&#xff0c;这样才能每次取出最小边</span>
        Arrays<span>.</span><span>sort</span><span>(</span>edge<span>,</span> <span>new</span> <span>Comparator</span><span><span>&lt;</span>Edge<span>&gt;</span></span><span>(</span><span>)</span> <span>{</span>
            <span>public</span> <span>int</span> <span>compare</span><span>(</span>Edge o1<span>,</span> Edge o2<span>)</span> <span>{</span>
                <span>return</span> o1<span>.</span>w <span>-</span> o2<span>.</span>w<span>;</span>
            <span>}</span><span>;</span>
        <span>}</span><span>)</span><span>;</span>
        <span>// 开始</span>
        <span>int</span> x<span>,</span> y<span>;</span>
        <span>int</span> sum <span>&#61;</span> <span>0</span><span>;</span><span>// 累加路径</span>
        <span>// 最多取出m条边</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>0</span><span>;</span> i <span>&lt;</span> m<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            <span>// 1.每次找最短的边</span>
            x <span>&#61;</span> <span>find</span><span>(</span>edge<span>[</span>i<span>]</span><span>.</span>u<span>)</span><span>;</span>
            y <span>&#61;</span> <span>find</span><span>(</span>edge<span>[</span>i<span>]</span><span>.</span>v<span>)</span><span>;</span>
            <span>// 2.判断不是同一个连通分量才继续</span>
            <span>if</span><span>(</span>x <span>!&#61;</span> y<span>)</span><span>{</span>
                sum <span>&#43;&#61;</span> edge<span>[</span>i<span>]</span><span>.</span>w<span>;</span>
                System<span>.</span>out<span>.</span><span>print</span><span>(</span><span>&#34;第&#34;</span><span>&#43;</span><span>(</span>i<span>&#43;</span><span>1</span><span>)</span><span>&#43;</span><span>&#34;条边找到&#xff1a;u:&#34;</span><span>&#43;</span>edge<span>[</span>i<span>]</span><span>.</span>u<span>&#43;</span><span>&#34;,v:&#34;</span><span>&#43;</span>edge<span>[</span>i<span>]</span><span>.</span>v<span>&#43;</span><span>&#34;,w:&#34;</span><span>&#43;</span>edge<span>[</span>i<span>]</span><span>.</span>w<span>)</span><span>;</span>
                <span>// 3.设y的父节点为x</span>
                parent<span>[</span>x<span>]</span> <span>&#61;</span> y<span>;</span><span>//</span>
                System<span>.</span>out<span>.</span><span>println</span><span>(</span><span>)</span><span>;</span>
            <span>}</span>
        <span>}</span>
        System<span>.</span>out<span>.</span><span>println</span><span>(</span><span>&#34;路径和:&#34;</span><span>&#43;</span>sum<span>)</span><span>;</span>
    <span>}</span>
    <span>// 辅助方法&#xff0c;是找父亲&#xff0c;为了两个节点在不在同一个连通分量</span>
    <span>public</span> <span>static</span> <span>int</span> <span>find</span><span>(</span><span>int</span> x<span>)</span><span>{</span>
        <span>// 返回的时候更新父节点&#xff0c;减少高度</span>
        <span>return</span> parent<span>[</span>x<span>]</span> <span>&#61;&#61;</span> x <span>?</span> x <span>:</span> <span>(</span>parent<span>[</span>x<span>]</span> <span>&#61;</span> <span>find</span><span>(</span>parent<span>[</span>x<span>]</span><span>)</span><span>)</span><span>;</span>
    <span>}</span>
    <span>public</span> <span>static</span> <span>void</span> <span>main</span><span>(</span>String<span>[</span><span>]</span> args<span>)</span> <span>{</span>
        Scanner sc <span>&#61;</span> <span>new</span> <span>Scanner</span><span>(</span>System<span>.</span>in<span>)</span><span>;</span>
        n <span>&#61;</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>;</span>
        m <span>&#61;</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>;</span>

        <span>// 初始化</span>
        parent <span>&#61;</span> <span>new</span> <span>int</span><span>[</span>n <span>&#43;</span> <span>1</span><span>]</span><span>;</span>

        edge <span>&#61;</span> <span>new</span> <span>Edge</span><span>[</span>m<span>]</span><span>;</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>0</span><span>;</span> i <span>&lt;</span> edge<span>.</span>length<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            <span>// 初始化</span>
            edge<span>[</span>i<span>]</span> <span>&#61;</span> <span>new</span> <span>Edge</span><span>(</span><span>)</span><span>;</span>
        <span>}</span>

        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>0</span><span>;</span> i <span>&lt;</span> m<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            edge<span>[</span>i<span>]</span><span>.</span>u <span>&#61;</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>;</span>
            edge<span>[</span>i<span>]</span><span>.</span>v <span>&#61;</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>;</span>
            edge<span>[</span>i<span>]</span><span>.</span>w <span>&#61;</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>;</span>
        <span>}</span>
        <span>Kural</span><span>(</span><span>)</span><span>;</span>

        sc<span>.</span><span>close</span><span>(</span><span>)</span><span>;</span>
    <span>}</span>
<span>}</span>
</code></pre>

<ol><li>
<p>输入数据<br>
6 10<br>
1 2 6<br>
3 1 1<br>
1 4 5<br>
2 3 5<br>
2 5 3<br>
3 4 5<br>
3 5 6<br>
3 6 4<br>
4 6 2<br>
5 6 6</p>

</li>
<li>
<p>输出数据<br>
<img src="/static/images/csdn/109164626/fdd4633943d746e2.png" alt="在这里插入图片描述" loading="lazy"></p>

</li>
<li>
<p>手绘生成图<br>
<img src="/static/images/csdn/109164626/b890833e6d365fc7.jpg" alt="在这里插入图片描述" loading="lazy"></p>

</li>
</ol>
