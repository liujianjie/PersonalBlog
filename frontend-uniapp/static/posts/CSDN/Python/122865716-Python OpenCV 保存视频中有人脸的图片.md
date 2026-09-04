<h3><a></a>一、需求</h3>

<ol><li>将视频中有人脸的图片保存在本地</li>
<li>人脸和眼睛范围需要用方框标注突出显示</li>
</ol>

<h3><a></a>二、分析</h3>

<p>使用在GitHub已有的检测人脸项目 <a href="https://github.com/yinchuandong/opencv-face" rel="noopener noreferrer">opencv2检测人脸项目</a></p>

<ul><li>流程</li>
</ul>

<ol><li>读取视频文件</li>
<li>读取当前秒视频的图像。(注&#xff1a;为了节省时间&#xff0c;读取视频的图像是一秒一秒读&#xff0c;而不是一帧一帧读)</li>
<li>用GitHub项目已有检测人脸代码检测视频当前秒的图像是否人脸&#xff0c;并用方框标识</li>
<li>将图片保存在本地</li>
</ol>

<h3><a></a>三、代码</h3>

<p>VideoImgTest.py</p>

<pre><code class="language-python"><span>import</span> traceback
<span>from</span> face <span>import</span> FaceDetect
<span>import</span> cv2
<span>import</span> os

savePath <span>&#61;</span> <span>&#39;faceimg/&#39;</span>
faceModel <span>&#61;</span> FaceDetect<span>(</span><span>)</span>
<span>def</span> <span>GetVideoFaceImg</span><span>(</span>pathName<span>)</span><span>:</span>
    <span>try</span><span>:</span>
        floderName <span>&#61;</span> pathName<span>.</span>split<span>(</span><span>&#39;/&#39;</span><span>)</span><span>[</span><span>-</span><span>1</span><span>]</span><span>.</span>split<span>(</span><span>&#39;.&#39;</span><span>)</span><span>[</span><span>0</span><span>]</span> <span># 用视频文件名作为文件夹名</span>
        csavePath <span>&#61;</span> savePath <span>&#43;</span> floderName <span># 完整路径</span>
        <span>if</span> <span>not</span> os<span>.</span>path<span>.</span>exists<span>(</span>csavePath<span>)</span><span>:</span><span># 创建文件夹</span>
            os<span>.</span>mkdir<span>(</span>csavePath<span>)</span>
        csavePath <span>&#43;&#61;</span> <span>&#39;/&#39;</span>
        vidcap <span>&#61;</span> cv2<span>.</span>VideoCapture<span>(</span>pathName<span>)</span><span># 读取视频</span>
        fps <span>&#61;</span> vidcap<span>.</span>get<span>(</span>cv2<span>.</span>CAP_PROP_FPS<span>)</span> <span># 视频的fps帧率</span>
        framNum <span>&#61;</span> vidcap<span>.</span>get<span>(</span><span>7</span><span>)</span> <span>#视频文件的总帧数</span>
        rate <span>&#61;</span> vidcap<span>.</span>get<span>(</span><span>5</span><span>)</span> <span># 帧速率</span>
        duration <span>&#61;</span> framNum <span>//</span> rate <span># 获取视频时长</span>
        sec <span>&#61;</span> <span>0</span> <span># 当前是多少秒</span>
        fid <span>&#61;</span> <span>0</span> <span># 图片开头名</span>
        <span>while</span> sec <span>&lt;</span> duration<span>:</span>
            vidcap<span>.</span><span>set</span><span>(</span>cv2<span>.</span>CAP_PROP_POS_FRAMES<span>,</span> sec <span>*</span> fps<span>)</span> <span># 定1位视频的第sec秒</span>
            suc<span>,</span> image <span>&#61;</span> vidcap<span>.</span>read<span>(</span><span>)</span> <span># 读取当前秒的图片</span>
            <span>if</span> suc<span>:</span> <span># 读取image成功</span>
                res <span>&#61;</span> faceModel<span>.</span>detect<span>(</span>image<span>)</span> <span># 开始检测人脸</span>
                <span>if</span> res<span>:</span>
                    <span># 保存成图片</span>
                    filename <span>&#61;</span> csavePath <span>&#43;</span> <span>str</span><span>(</span>fid<span>)</span> <span>&#43;</span> <span>&#39;.jpg&#39;</span> <span># 文件名</span>
                    cv2<span>.</span>imwrite<span>(</span>filename<span>,</span> image<span>)</span><span># 保存到本地</span>
                    fid <span>&#43;&#61;</span> <span>1</span>
                    <span>print</span><span>(</span>filename<span>,</span> <span>&#39;保存成功&#39;</span><span>)</span>
            sec <span>&#43;&#61;</span> <span>1</span> <span># 每次前进1秒</span>
    <span>except</span><span>:</span>
        traceback<span>.</span>print_exc<span>(</span><span>)</span>
    <span>finally</span><span>:</span>
        vidcap<span>.</span>release<span>(</span><span>)</span>

<span>if</span> __name__ <span>&#61;&#61;</span> <span>&#39;__main__&#39;</span><span>:</span>
    videoPath <span>&#61;</span> <span>&#39;E:/AllWorkSpace1/Pytharm/pythonProjectPaWeb/TestOpenCv/Video/&#39;</span>
    videonames <span>&#61;</span> <span>[</span><span>&#39;1.mp4&#39;</span><span>,</span> <span>&#39;2.mp4&#39;</span><span>,</span> <span>&#39;3.mp4&#39;</span><span>,</span> <span>&#39;4.mp4&#39;</span><span>]</span>
    <span>for</span> n <span>in</span> videonames<span>:</span>
        GetVideoFaceImg<span>(</span>videoPath <span>&#43;</span> n<span>)</span>
</code></pre>

<p>face.py</p>

<pre><code class="language-python"><span>import</span> cv2
<span>def</span> <span>detectFace</span><span>(</span>img<span>,</span> cascade<span>)</span><span>:</span>
    rects <span>&#61;</span> cascade<span>.</span>detectMultiScale<span>(</span>img<span>,</span> scaleFactor<span>&#61;</span><span>1.5</span><span>,</span> minNeighbors<span>&#61;</span><span>5</span><span>)</span>
    <span>if</span> <span>len</span><span>(</span>rects<span>)</span> <span>&#61;&#61;</span> <span>0</span><span>:</span>
        <span>return</span> <span>[</span><span>]</span>
    <span>return</span> rects

<span>class</span> <span>FaceDetect</span><span>(</span><span>object</span><span>)</span><span>:</span>
    <span>def</span> <span>__init__</span><span>(</span>self<span>)</span><span>:</span>
        <span># 正脸</span>
        self<span>.</span>front_fn <span>&#61;</span> <span>&#39;haarcascades/haarcascade_frontalface_default.xml&#39;</span>
        <span># 侧脸</span>
        self<span>.</span>profile_fn <span>&#61;</span> <span>&#39;haarcascades/haarcascade_profileface.xml&#39;</span>
        <span># 眼睛</span>
        self<span>.</span>profile_fn <span>&#61;</span> <span>&#39;haarcascades/haarcascade_eye.xml&#39;</span>
        <span># 读取分类器,CascadeClassifier下面有一个detectMultiScale方法来得到矩形</span>
        self<span>.</span>frontCascade <span>&#61;</span> cv2<span>.</span>CascadeClassifier<span>(</span>self<span>.</span>front_fn<span>)</span>
        self<span>.</span>profileCascade <span>&#61;</span> cv2<span>.</span>CascadeClassifier<span>(</span>self<span>.</span>profile_fn<span>)</span>
        self<span>.</span>eyeCascade <span>&#61;</span> cv2<span>.</span>CascadeClassifier<span>(</span>self<span>.</span>profile_fn<span>)</span>
        <span>return</span>

    <span>def</span> <span>detect</span><span>(</span>self<span>,</span> img<span>)</span><span>:</span>
        <span># 转换为灰度图</span>
        gray <span>&#61;</span> cv2<span>.</span>cvtColor<span>(</span>img<span>,</span> cv2<span>.</span>COLOR_BGR2GRAY<span>)</span>
        <span># 直方图均衡处理</span>
        gray <span>&#61;</span> cv2<span>.</span>equalizeHist<span>(</span>gray<span>)</span>
        <span># 通过分类器得到rects</span>
        rects <span>&#61;</span> detectFace<span>(</span>gray<span>,</span> self<span>.</span>frontCascade<span>)</span>
        <span>if</span> <span>len</span><span>(</span>rects<span>)</span> <span>&#61;&#61;</span> <span>0</span><span>:</span>
            <span># 侧脸检测</span>
            rects <span>&#61;</span> detectFace<span>(</span>gray<span>,</span> self<span>.</span>profileCascade<span>)</span>
        <span>if</span> <span>len</span><span>(</span>rects<span>)</span> <span>!&#61;</span> <span>0</span><span>:</span>
            <span>for</span> <span>(</span>x<span>,</span> y<span>,</span> w<span>,</span> h<span>)</span> <span>in</span> rects<span>:</span>
                <span># 绘制脸部方框</span>
                cv2<span>.</span>rectangle<span>(</span>img<span>,</span> <span>(</span>x<span>,</span> y<span>)</span><span>,</span> <span>(</span>x <span>&#43;</span> w<span>,</span> y <span>&#43;</span> h<span>)</span><span>,</span> <span>(</span><span>0</span><span>,</span> <span>255</span><span>,</span> <span>0</span><span>)</span><span>,</span> <span>2</span><span>)</span>
                faceColorImg <span>&#61;</span> img<span>[</span>y <span>:</span> y <span>&#43;</span> <span>int</span><span>(</span>h <span>*</span> <span>0.5</span><span>)</span><span>,</span> x <span>:</span> x <span>&#43;</span> w<span>]</span><span># 人脸原图&#xff0c;h * 0.5是因为眼睛检测不准确&#xff0c;避免检测把嘴巴也当成眼睛</span>
                faceGray <span>&#61;</span> gray<span>[</span>y <span>:</span> y <span>&#43;</span> <span>int</span><span>(</span>h <span>*</span> <span>0.5</span><span>)</span><span>,</span> x <span>:</span> x <span>&#43;</span> w<span>]</span><span># 人脸灰度图</span>
                <span># 检测完人脸再检测眼睛&#xff0c;可以过滤掉部分人脸模糊的图片</span>
                eyes <span>&#61;</span> self<span>.</span>eyeCascade<span>.</span>detectMultiScale<span>(</span>faceGray<span>)</span><span># 检测眼睛</span>
                <span>if</span> <span>len</span><span>(</span>eyes<span>)</span> <span>!&#61;</span> <span>0</span><span>:</span>
                    <span># 绘制眼睛方框</span>
                    <span>for</span> <span>(</span>e_x<span>,</span> e_y<span>,</span> e_w<span>,</span> e_h<span>)</span> <span>in</span> eyes<span>:</span>
                        cv2<span>.</span>rectangle<span>(</span>faceColorImg<span>,</span> <span>(</span>e_x<span>,</span> e_y<span>)</span><span>,</span> <span>(</span>e_x <span>&#43;</span> e_w<span>,</span> e_y <span>&#43;</span> e_h<span>)</span><span>,</span> <span>(</span><span>0</span><span>,</span> <span>0</span><span>,</span> <span>255</span><span>)</span><span>,</span> <span>2</span><span>)</span>  <span># 绘制眼睛方框</span>
                    <span>return</span> <span>True</span>
        <span>return</span> <span>False</span>

</code></pre>

<h3><a></a>四、运行结果</h3>

<p><img src="/static/images/csdn/122865716/e6118cca4ba76510.png" loading="lazy"><br> <img src="/static/images/csdn/122865716/afb6ef2b7ad7dcd2.png" alt="在这里插入图片描述" loading="lazy"><br> <img src="/static/images/csdn/122865716/6e264325b5bb9ea9.png" alt="在这里插入图片描述" loading="lazy"></p>

<h3><a></a>五、细节&#xff1a;解决保存有人脸模糊的图片问题</h3>

<ul><li>解决思路<br> 采用双层检测&#xff0c;先检测人脸后&#xff0c;再人脸的基础上检测是否有眼睛&#xff0c;再保存即可。</li>
<li>正如face.py&#xff0c;以下部分所写</li>
</ul>

<pre><code class="language-python"><span>.</span><span>.</span><span>.</span>
        <span>if</span> <span>len</span><span>(</span>rects<span>)</span> <span>!&#61;</span> <span>0</span><span>:</span>
            <span>for</span> <span>(</span>x<span>,</span> y<span>,</span> w<span>,</span> h<span>)</span> <span>in</span> rects<span>:</span>
                <span># 绘制脸部方框</span>
                cv2<span>.</span>rectangle<span>(</span>img<span>,</span> <span>(</span>x<span>,</span> y<span>)</span><span>,</span> <span>(</span>x <span>&#43;</span> w<span>,</span> y <span>&#43;</span> h<span>)</span><span>,</span> <span>(</span><span>0</span><span>,</span> <span>255</span><span>,</span> <span>0</span><span>)</span><span>,</span> <span>2</span><span>)</span>
                faceColorImg <span>&#61;</span> img<span>[</span>y <span>:</span> y <span>&#43;</span> <span>int</span><span>(</span>h <span>*</span> <span>0.5</span><span>)</span><span>,</span> x <span>:</span> x <span>&#43;</span> w<span>]</span><span># 人脸原图&#xff0c;h * 0.5是因为眼睛检测不准确&#xff0c;避免检测把嘴巴也当成眼睛</span>
                faceGray <span>&#61;</span> gray<span>[</span>y <span>:</span> y <span>&#43;</span> <span>int</span><span>(</span>h <span>*</span> <span>0.5</span><span>)</span><span>,</span> x <span>:</span> x <span>&#43;</span> w<span>]</span><span># 人脸灰度图</span>
                <span># 检测完人脸再检测眼睛&#xff0c;可以过滤掉人脸模糊的图片</span>
                eyes <span>&#61;</span> self<span>.</span>eyeCascade<span>.</span>detectMultiScale<span>(</span>faceGray<span>)</span><span># 检测眼睛</span>
                <span>if</span> <span>len</span><span>(</span>eyes<span>)</span> <span>!&#61;</span> <span>0</span><span>:</span>
                    <span># 绘制眼睛方框</span>
                    <span>for</span> <span>(</span>e_x<span>,</span> e_y<span>,</span> e_w<span>,</span> e_h<span>)</span> <span>in</span> eyes<span>:</span>
                        cv2<span>.</span>rectangle<span>(</span>faceColorImg<span>,</span> <span>(</span>e_x<span>,</span> e_y<span>)</span><span>,</span> <span>(</span>e_x <span>&#43;</span> e_w<span>,</span> e_y <span>&#43;</span> e_h<span>)</span><span>,</span> <span>(</span><span>0</span><span>,</span> <span>0</span><span>,</span> <span>255</span><span>)</span><span>,</span> <span>2</span><span>)</span>  <span># 绘制眼睛方框</span>
                    <span>return</span> <span>True</span>
        <span>return</span> <span>False</span>
</code></pre>
