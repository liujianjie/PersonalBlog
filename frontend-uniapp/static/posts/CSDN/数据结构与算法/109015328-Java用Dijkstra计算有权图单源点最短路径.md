<h3><a></a>引入</h3>

<p>随手笔记&#xff0c;做的不好见谅。<br>
DijKstra算法个人理解</p>

<ol><li>每次取出最短路径的顶点</li>
<li>由该点进行扩散&#xff0c;遍历该点的邻接点得到新点</li>
<li>若源点到该点&#43;该点到新点&lt;源点到新点&#xff0c;就更新源点到新点的值</li>
<li>添加进该新点进队列下次由它扩散&#xff0c;如此循环</li>
</ol>

<h3><a></a>代码</h3>

<p>1.用邻接矩阵表示的图</p>

<pre><code class="language-java"><span>import</span> java<span>.</span>util<span>.</span>Scanner<span>;</span>

<span>public</span> <span>class</span> <span>DijkstraMatrixShoterPath</span> <span>{</span>
    <span>static</span> <span>int</span> n<span>;</span><span>// 点数</span>
    <span>static</span> <span>int</span> e<span>;</span><span>// 边数</span>
    <span>static</span> <span>int</span> G<span>[</span><span>]</span><span>[</span><span>]</span><span>;</span><span>// 领接矩阵</span>
    <span>static</span> <span>boolean</span> visit<span>[</span><span>]</span><span>;</span><span>// 是否访问过的节点</span>
    <span>static</span> <span>int</span> dis<span>[</span><span>]</span><span>;</span><span>// 路径 dis[i] &#61; j, 默认1到节点i最短路径j</span>
    <span>static</span> <span>int</span> path<span>[</span><span>]</span><span>;</span><span>// 记录路线</span>

    <span>// 寻找源点到节点最下的路径节点&#xff0c;并且没有访问过的</span>
    <span>public</span> <span>static</span> <span>int</span> <span>findMinNode</span><span>(</span><span>)</span><span>{</span>
        <span>int</span> max <span>&#61;</span> Integer<span>.</span>MAX_VALUE<span>;</span>
        <span>int</span> node <span>&#61;</span> <span>-</span><span>1</span><span>;</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>1</span><span>;</span> i <span>&lt;&#61;</span> n<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            <span>if</span><span>(</span>dis<span>[</span>i<span>]</span> <span>&lt;</span> max <span>&amp;&amp;</span> <span>!</span>visit<span>[</span>i<span>]</span><span>)</span><span>{</span>
                max <span>&#61;</span> dis<span>[</span>i<span>]</span><span>;</span>
                node <span>&#61;</span> i<span>;</span>
            <span>}</span>
        <span>}</span>
        <span>return</span> node<span>;</span><span>// 如果返回-1代表没找到</span>
    <span>}</span>

    <span>// dij</span>
    <span>public</span> <span>static</span> <span>void</span> <span>dijstrax</span><span>(</span><span>int</span> yuan<span>)</span><span>{</span>
        <span>// 初始化源点为0代表最小&#xff0c;第一个取出</span>
        dis<span>[</span>yuan<span>]</span> <span>&#61;</span> <span>0</span><span>;</span>
        path<span>[</span>yuan<span>]</span> <span>&#61;</span> <span>-</span><span>1</span><span>;</span><span>// 源点记录区分</span>
        <span>int</span> u <span>&#61;</span> <span>0</span><span>;</span>
        <span>while</span><span>(</span><span>true</span><span>)</span><span>{</span>
            u <span>&#61;</span> <span>findMinNode</span><span>(</span><span>)</span><span>;</span>
            <span>// &#61;-1代表都访问过并扩散了&#xff0c;可以退出了</span>
            <span>if</span><span>(</span>u <span>&#61;&#61;</span> <span>-</span><span>1</span><span>)</span><span>{</span>
                <span>break</span><span>;</span>
            <span>}</span>
            <span>// 标记访问了当前节点</span>
            visit<span>[</span>u<span>]</span> <span>&#61;</span> <span>true</span><span>;</span>
            <span>// 以当前u节点&#xff0c;扩散它的领接点</span>
            <span>for</span><span>(</span><span>int</span> j <span>&#61;</span> <span>1</span><span>;</span> j <span>&lt;&#61;</span> n<span>;</span> j<span>&#43;&#43;</span><span>)</span><span>{</span>
                <span>/*
                当前j点没访问过&#xff0c;并且有路径。
                */</span>
                <span>if</span><span>(</span><span>!</span>visit<span>[</span>j<span>]</span> <span>&amp;&amp;</span> G<span>[</span>u<span>]</span><span>[</span>j<span>]</span> <span>&lt;</span> Integer<span>.</span>MAX_VALUE<span>)</span><span>{</span>
                    <span>// 如果&#xff1a;源点到点u&#43;u点到j点 &lt; 源点到j点&#xff0c;就更新源点到j点的距离。</span>
                    <span>if</span><span>(</span>dis<span>[</span>u<span>]</span> <span>&#43;</span> G<span>[</span>u<span>]</span><span>[</span>j<span>]</span> <span>&lt;</span> dis<span>[</span>j<span>]</span><span>)</span><span>{</span>
                        dis<span>[</span>j<span>]</span> <span>&#61;</span> dis<span>[</span>u<span>]</span> <span>&#43;</span> G<span>[</span>u<span>]</span><span>[</span>j<span>]</span><span>;</span>
                        path<span>[</span>j<span>]</span> <span>&#61;</span> u<span>;</span>
                    <span>}</span>
                <span>}</span>
            <span>}</span>
        <span>}</span>
    <span>}</span>

    <span>// 打印路径</span>
    <span>public</span> <span>static</span> <span>void</span> <span>printPath</span><span>(</span><span>int</span> u<span>)</span><span>{</span>
        <span>// 如果是0代表到达起点</span>
        <span>if</span><span>(</span>path<span>[</span>u<span>]</span> <span>&#61;&#61;</span> <span>-</span><span>1</span><span>)</span><span>{</span>
            System<span>.</span>out<span>.</span><span>print</span><span>(</span><span>&#34;路径&#xff1a;&#34;</span><span>&#43;</span>u<span>&#43;</span><span>&#34;-&gt;&#34;</span><span>)</span><span>;</span>
        <span>}</span><span>else</span><span>{</span>
            <span>// 上一层</span>
            <span>printPath</span><span>(</span>path<span>[</span>u<span>]</span><span>)</span><span>;</span>
            <span>// 递归结束&#xff0c;打印路径</span>
            System<span>.</span>out<span>.</span><span>print</span><span>(</span>u<span>&#43;</span><span>&#34;-&gt;&#34;</span><span>)</span><span>;</span>
        <span>}</span>
    <span>}</span>
    <span>public</span> <span>static</span> <span>void</span> <span>main</span><span>(</span>String<span>[</span><span>]</span> args<span>)</span> <span>{</span>
        Scanner sc <span>&#61;</span> <span>new</span> <span>Scanner</span><span>(</span>System<span>.</span>in<span>)</span><span>;</span>
        n <span>&#61;</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>;</span>
        e <span>&#61;</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>;</span>
        <span>// 初始化</span>
        G <span>&#61;</span> <span>new</span> <span>int</span><span>[</span>n <span>&#43;</span> <span>1</span><span>]</span><span>[</span>n <span>&#43;</span> <span>1</span><span>]</span><span>;</span>
        dis <span>&#61;</span> <span>new</span> <span>int</span><span>[</span>n <span>&#43;</span> <span>1</span><span>]</span><span>;</span>
        path <span>&#61;</span> <span>new</span> <span>int</span><span>[</span>n <span>&#43;</span> <span>1</span><span>]</span><span>;</span>
        visit <span>&#61;</span> <span>new</span> <span>boolean</span><span>[</span>n <span>&#43;</span> <span>1</span><span>]</span><span>;</span>
        <span>// 初始化正无穷</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>1</span><span>;</span> i <span>&lt;&#61;</span> n<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            <span>for</span><span>(</span><span>int</span> j <span>&#61;</span> <span>1</span><span>;</span> j <span>&lt;&#61;</span> n<span>;</span> j<span>&#43;&#43;</span><span>)</span><span>{</span>
                G<span>[</span>i<span>]</span><span>[</span>j<span>]</span> <span>&#61;</span> Integer<span>.</span>MAX_VALUE<span>;</span>
            <span>}</span>
        <span>}</span>
        <span>// 路径初始化为正无穷</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>0</span><span>;</span> i <span>&lt;</span> dis<span>.</span>length<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            dis<span>[</span>i<span>]</span> <span>&#61;</span> Integer<span>.</span>MAX_VALUE<span>;</span>
        <span>}</span>
        <span>// 输入边</span>
        <span>int</span> u<span>,</span> v<span>,</span> vl<span>;</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>0</span><span>;</span> i <span>&lt;</span> e<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            u <span>&#61;</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>;</span>
            v <span>&#61;</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>;</span>
            vl <span>&#61;</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>;</span>
            G<span>[</span>u<span>]</span><span>[</span>v<span>]</span> <span>&#61;</span> vl<span>;</span> <span>// 有向有权图</span>
        <span>}</span>

        <span>// 从1开始的路径</span>
        <span>dijstrax</span><span>(</span><span>1</span><span>)</span><span>;</span>

        <span>// 得到长度</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>2</span><span>;</span> i <span>&lt;&#61;</span> n<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            System<span>.</span>out<span>.</span><span>print</span><span>(</span><span>&#34;源点1到点&#34;</span><span>&#43;</span>i<span>&#43;</span><span>&#34;的长度&#xff1a;&#34;</span><span>&#43;</span>dis<span>[</span>i<span>]</span><span>&#43;</span><span>&#34;,&#34;</span><span>)</span><span>;</span>
            <span>// 打印路径</span>
            <span>printPath</span><span>(</span>i<span>)</span><span>;</span>
            System<span>.</span>out<span>.</span><span>println</span><span>(</span><span>)</span><span>;</span>
        <span>}</span>
        sc<span>.</span><span>close</span><span>(</span><span>)</span><span>;</span>
    <span>}</span>
<span>}</span>
</code></pre>

<p>2.输入数据<br>
6 8<br>
1 2 2<br>
1 3 1<br>
2 6 6<br>
3 4 2<br>
3 5 10<br>
3 6 2<br>
4 5 3<br>
4 6 1<br>
3.对应的图<br>
<img src="/static/images/csdn/109015328/14ae786ce9cfffe0.jpg" alt="在这里插入图片描述" loading="lazy"></p>

<p>4.输出数据<br>
<img src="/static/images/csdn/109015328/a770eb44d6e20e0f.png" alt="在这里插入图片描述" loading="lazy"><br>
5.邻接表表示图</p>

<pre><code class="language-java"><span>import</span> java<span>.</span>util<span>.</span>ArrayList<span>;</span>
<span>import</span> java<span>.</span>util<span>.</span>Scanner<span>;</span>

<span>public</span> <span>class</span> <span>AdlistDijkstraShoterPath</span> <span>{</span>
    <span>static</span> <span>class</span> <span>Edge</span><span>{</span>
        <span>int</span> u<span>,</span> v<span>,</span> val<span>;</span>
        <span>public</span> <span>Edge</span><span>(</span><span>int</span> u<span>,</span> <span>int</span> v<span>,</span> <span>int</span> val<span>)</span><span>{</span>
            <span>this</span><span>.</span>u <span>&#61;</span> u<span>;</span>
            <span>this</span><span>.</span>v <span>&#61;</span> v<span>;</span>
            <span>this</span><span>.</span>val <span>&#61;</span> val<span>;</span>
        <span>}</span>
    <span>}</span>
    <span>static</span> <span>int</span> n<span>;</span><span>// 点数</span>
    <span>static</span> <span>int</span> e<span>;</span><span>// 边数</span>
    <span>static</span> ArrayList<span><span>&lt;</span>Edge<span>&gt;</span></span> edgelist<span>;</span><span>// 边的具体信息</span>
    <span>static</span> ArrayList<span><span>&lt;</span>Integer<span>&gt;</span></span> G<span>[</span><span>]</span><span>;</span>    <span>// 邻接表 G[i] 。G[I] &#61; list:J,K&#xff0c;顶点i的size条边&#xff0c;在edge保存的序号J、K</span>
    <span>static</span> <span>boolean</span> visit<span>[</span><span>]</span><span>;</span><span>// 是否访问过的节点</span>
    <span>static</span> <span>int</span> dis<span>[</span><span>]</span><span>;</span><span>// 路径 dis[i] &#61; j, 默认1到节点i最短路径j</span>
    <span>static</span> <span>int</span> path<span>[</span><span>]</span><span>;</span><span>// 记录路线</span>

    <span>// 寻找源点到节点最下的路径节点&#xff0c;并且没有访问过的</span>
    <span>public</span> <span>static</span> <span>int</span> <span>findMinNode</span><span>(</span><span>)</span><span>{</span>
        <span>int</span> max <span>&#61;</span> Integer<span>.</span>MAX_VALUE<span>;</span>
        <span>int</span> node <span>&#61;</span> <span>-</span><span>1</span><span>;</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>1</span><span>;</span> i <span>&lt;&#61;</span> n<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            <span>if</span><span>(</span>dis<span>[</span>i<span>]</span> <span>&lt;</span> max <span>&amp;&amp;</span> <span>!</span>visit<span>[</span>i<span>]</span><span>)</span><span>{</span>
                max <span>&#61;</span> dis<span>[</span>i<span>]</span><span>;</span>
                node <span>&#61;</span> i<span>;</span>
            <span>}</span>
        <span>}</span>
        <span>return</span> node<span>;</span><span>// 如果返回-1代表没找到</span>
    <span>}</span>

    <span>// dij</span>
    <span>public</span> <span>static</span> <span>void</span> <span>dijstrax</span><span>(</span><span>int</span> yuan<span>)</span><span>{</span>
        <span>// 初始化源点为0代表最小&#xff0c;第一个取出</span>
        dis<span>[</span>yuan<span>]</span> <span>&#61;</span> <span>0</span><span>;</span>
        path<span>[</span>yuan<span>]</span> <span>&#61;</span> <span>-</span><span>1</span><span>;</span><span>// 源点记录区分</span>
        <span>int</span> u <span>&#61;</span> <span>0</span><span>;</span>
        <span>while</span><span>(</span><span>true</span><span>)</span><span>{</span>
            u <span>&#61;</span> <span>findMinNode</span><span>(</span><span>)</span><span>;</span>
            <span>// &#61;-1代表都访问过并扩散了&#xff0c;可以退出了</span>
            <span>if</span><span>(</span>u <span>&#61;&#61;</span> <span>-</span><span>1</span><span>)</span><span>{</span>
                <span>break</span><span>;</span>
            <span>}</span>
            <span>// 标记访问了当前节点</span>
            visit<span>[</span>u<span>]</span> <span>&#61;</span> <span>true</span><span>;</span>
            <span>// 以当前u节点&#xff0c;扩散它的领接点</span>
            <span>for</span><span>(</span><span>int</span> j <span>&#61;</span> <span>0</span><span>;</span> j <span>&lt;</span> G<span>[</span>u<span>]</span><span>.</span><span>size</span><span>(</span><span>)</span><span>;</span> j<span>&#43;&#43;</span><span>)</span><span>{</span>
                <span>// 从边list中取出具体边信息</span>
                Edge ed <span>&#61;</span> edgelist<span>.</span><span>get</span><span>(</span>G<span>[</span>u<span>]</span><span>.</span><span>get</span><span>(</span>j<span>)</span><span>)</span><span>;</span>
                <span>// v点没有访问过</span>
                <span>if</span><span>(</span><span>!</span>visit<span>[</span>ed<span>.</span>v<span>]</span><span>)</span><span>{</span>
                    <span>// 如果&#xff1a;源点到点u&#43;u点到v点 &lt; 源点到j点 &#xff0c;就更新</span>
                    <span>if</span><span>(</span>dis<span>[</span>u<span>]</span> <span>&#43;</span> ed<span>.</span>val <span>&lt;</span> dis<span>[</span>ed<span>.</span>v<span>]</span><span>)</span><span>{</span>
                        dis<span>[</span>ed<span>.</span>v<span>]</span> <span>&#61;</span> dis<span>[</span>u<span>]</span> <span>&#43;</span> ed<span>.</span>val<span>;</span>
                        path<span>[</span>ed<span>.</span>v<span>]</span> <span>&#61;</span> u<span>;</span>
                    <span>}</span>
                <span>}</span>
            <span>}</span>
        <span>}</span>
    <span>}</span>

    <span>// 打印路径</span>
    <span>public</span> <span>static</span> <span>void</span> <span>printPath</span><span>(</span><span>int</span> u<span>)</span><span>{</span>
        <span>// 如果是0代表到达起点</span>
        <span>if</span><span>(</span>path<span>[</span>u<span>]</span> <span>&#61;&#61;</span> <span>-</span><span>1</span><span>)</span><span>{</span>
            System<span>.</span>out<span>.</span><span>print</span><span>(</span><span>&#34;路径&#xff1a;&#34;</span><span>&#43;</span>u<span>&#43;</span><span>&#34;-&gt;&#34;</span><span>)</span><span>;</span>
        <span>}</span><span>else</span><span>{</span>
            <span>// 上一层</span>
            <span>printPath</span><span>(</span>path<span>[</span>u<span>]</span><span>)</span><span>;</span>
            <span>// 递归结束&#xff0c;打印路径</span>
            System<span>.</span>out<span>.</span><span>print</span><span>(</span>u<span>&#43;</span><span>&#34;-&gt;&#34;</span><span>)</span><span>;</span>
        <span>}</span>
    <span>}</span>

    <span>// 带权有向图的添加</span>
    <span>public</span> <span>static</span> <span>void</span> <span>insertEdge</span><span>(</span><span>int</span> from<span>,</span> <span>int</span> to<span>,</span> <span>int</span> vl<span>)</span><span>{</span>
        edgelist<span>.</span><span>add</span><span>(</span><span>new</span> <span>Edge</span><span>(</span>from<span>,</span> to<span>,</span> vl<span>)</span><span>)</span><span>;</span>
        <span>// 在edgelist中的下标</span>
        <span>int</span> size <span>&#61;</span> edgelist<span>.</span><span>size</span><span>(</span><span>)</span><span>;</span>
        G<span>[</span>from<span>]</span><span>.</span><span>add</span><span>(</span>size <span>-</span> <span>1</span><span>)</span><span>;</span><span>// 在edgelist的下标</span>
    <span>}</span>
    <span>public</span> <span>static</span> <span>void</span> <span>main</span><span>(</span>String<span>[</span><span>]</span> args<span>)</span> <span>{</span>
        Scanner sc <span>&#61;</span> <span>new</span> <span>Scanner</span><span>(</span>System<span>.</span>in<span>)</span><span>;</span>
        n <span>&#61;</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>;</span>
        e <span>&#61;</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>;</span>
        <span>// 初始化</span>
        edgelist <span>&#61;</span> <span>new</span> <span>ArrayList</span><span><span>&lt;</span>Edge<span>&gt;</span></span><span>(</span><span>)</span><span>;</span>
        G <span>&#61;</span> <span>new</span> <span>ArrayList</span><span>[</span>n <span>&#43;</span> <span>1</span><span>]</span><span>;</span>
        dis <span>&#61;</span> <span>new</span> <span>int</span><span>[</span>n <span>&#43;</span> <span>1</span><span>]</span><span>;</span>
        path <span>&#61;</span> <span>new</span> <span>int</span><span>[</span>n <span>&#43;</span> <span>1</span><span>]</span><span>;</span>
        visit <span>&#61;</span> <span>new</span> <span>boolean</span><span>[</span>n <span>&#43;</span> <span>1</span><span>]</span><span>;</span>
        <span>// 初始化G</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>0</span><span>;</span> i <span>&lt;</span> G<span>.</span>length<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            G<span>[</span>i<span>]</span> <span>&#61;</span> <span>new</span> <span>ArrayList</span><span>&lt;</span><span>&gt;</span><span>(</span><span>)</span><span>;</span>
        <span>}</span>
        <span>// 路径初始化为正无穷</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>0</span><span>;</span> i <span>&lt;</span> dis<span>.</span>length<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            dis<span>[</span>i<span>]</span> <span>&#61;</span> Integer<span>.</span>MAX_VALUE<span>;</span>
        <span>}</span>
        <span>// 输入边</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>0</span><span>;</span> i <span>&lt;</span> e<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            <span>insertEdge</span><span>(</span>sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>,</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>,</span> sc<span>.</span><span>nextInt</span><span>(</span><span>)</span><span>)</span><span>;</span>
        <span>}</span>

        <span>// 从1开始的路径</span>
        <span>dijstrax</span><span>(</span><span>1</span><span>)</span><span>;</span>

        <span>// 得到长度</span>
        <span>for</span><span>(</span><span>int</span> i <span>&#61;</span> <span>1</span><span>;</span> i <span>&lt;&#61;</span> n<span>;</span> i<span>&#43;&#43;</span><span>)</span><span>{</span>
            System<span>.</span>out<span>.</span><span>print</span><span>(</span><span>&#34;源点1到点&#34;</span><span>&#43;</span>i<span>&#43;</span><span>&#34;的长度&#xff1a;&#34;</span><span>&#43;</span>dis<span>[</span>i<span>]</span><span>&#43;</span><span>&#34;,&#34;</span><span>)</span><span>;</span>
            <span>// 打印路径</span>
            <span>printPath</span><span>(</span>i<span>)</span><span>;</span>
            System<span>.</span>out<span>.</span><span>println</span><span>(</span><span>)</span><span>;</span>
        <span>}</span>
        sc<span>.</span><span>close</span><span>(</span><span>)</span><span>;</span>
    <span>}</span>
<span>}</span>
</code></pre>
