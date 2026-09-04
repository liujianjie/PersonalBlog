<p></p>

<div>
 <h4>文章目录</h4>

 <ul><li><a href="#_2" rel="noopener noreferrer">一、例子</a></li>
<li><a href="#_94" rel="noopener noreferrer">二、报错及原因</a></li>
<li><a href="#_101" rel="noopener noreferrer">三、解决方法</a></li>
<li><ul><li><a href="#1execute_102" rel="noopener noreferrer">1.在每个execute前加上互斥锁</a></li>
<li><a href="#2pool1mapfunc_listfunc_130" rel="noopener noreferrer">2.在pool1.map(func, list)中参数的func函数中&#xff0c;实例化一个数据库对象</a></li>
<li><a href="#3KsMySqlpool_160" rel="noopener noreferrer">3.在KsMySql数据库链接类中使用数据库链接池获取链接&#xff0c;将pool链接池为类对象</a></li>
</ul>

 </li>
</ul>

</div>

<p></p>

<hr>
<h2><a></a>一、例子</h2>

<ul><li>需求<br> 使用多线程下载视频到本地&#xff0c;将视频的名字保存在数据库表中&#xff0c;数据库表中不能保存重复视频名字</li>
<li>demo.py</li>
</ul>

<pre><code class="language-python"><span>from</span> multiprocessing<span>.</span>dummy <span>import</span> Pool
<span>import</span> traceback
<span>import</span> requests
<span>import</span> pymysql
<span>import</span> os
<span># 习惯函数名开头大写&#xff0c;变量名开头小写&#xff0c;还没适应Python写代码规范&#xff0c;见谅</span>

<span># 数据库链接类</span>
<span>class</span> <span>KsMySql</span><span>:</span>
    <span>def</span> <span>__init__</span><span>(</span>self<span>)</span><span>:</span>
        self<span>.</span>conn <span>&#61;</span> pymysql<span>.</span>Connect<span>(</span>host<span>&#61;</span><span>&#39;127.0.0.1&#39;</span><span>,</span> port<span>&#61;</span><span>3306</span><span>,</span> user<span>&#61;</span><span>&#39;root&#39;</span><span>,</span> password<span>&#61;</span><span>&#39;1234567&#39;</span><span>,</span> db<span>&#61;</span><span>&#39;pythonspider&#39;</span><span>,</span> charset<span>&#61;</span><span>&#39;utf8mb4&#39;</span><span>)</span> <span># 普通链接</span>
        self<span>.</span>cursor <span>&#61;</span> self<span>.</span>conn<span>.</span>cursor<span>(</span><span>)</span>

    <span># 是否保存过了通过视频名称查找, 返回true为不存在&#xff0c;false为存在</span>
    <span>def</span> <span>IsSaveVideoByName</span><span>(</span>self<span>,</span> filename<span>)</span><span>:</span>
        <span>try</span><span>:</span>
            self<span>.</span>cursor<span>.</span>execute<span>(</span><span>&#39;select * from ksvideoinfo where filename &#61; &#34;%s&#34;&#39;</span> <span>%</span><span>(</span>filename<span>)</span><span>)</span>
            result <span>&#61;</span> self<span>.</span>cursor<span>.</span>fetchone<span>(</span><span>)</span>
            <span>return</span> result <span>is</span> <span>not</span> <span>None</span>
        <span>except</span><span>:</span>
            <span>print</span><span>(</span><span>&#39;IsSaveVideoByName 查询错误&#39;</span><span>)</span>
            traceback<span>.</span>print_exc<span>(</span><span>)</span>
            <span>return</span> <span>True</span>

    <span># 插入视频信息</span>
    <span>def</span> <span>SaveVideoInfo</span><span>(</span>self<span>,</span> filename<span>)</span><span>:</span>
        <span>try</span><span>:</span>
            self<span>.</span>cursor<span>.</span>execute<span>(</span><span>&#39;insert into ksvideoinfo(filename) values(&#34;%s&#34;)&#39;</span><span>%</span><span>(</span>filename<span>)</span><span>)</span>
            self<span>.</span>conn<span>.</span>commit<span>(</span><span>)</span>
            <span>print</span><span>(</span><span>&#39;SaveVideoInfo 插入数据成功&#39;</span><span>)</span>
        <span>except</span> Exception <span>as</span> e<span>:</span>
            self<span>.</span>conn<span>.</span>rollback<span>(</span><span>)</span>
            <span>print</span><span>(</span><span>&#39;SaveVideoInfo 插入数据错误&#39;</span><span>)</span>
            <span>print</span><span>(</span>e<span>)</span>
            traceback<span>.</span>print_exc<span>(</span><span>)</span>

    <span>def</span> <span>__del__</span><span>(</span>self<span>)</span><span>:</span>
        self<span>.</span>cursor<span>.</span>close<span>(</span><span>)</span>
        self<span>.</span>conn<span>.</span>close<span>(</span><span>)</span>

<span># 全局变量</span>
ksmysql <span>&#61;</span> KsMySql<span>(</span><span>)</span><span># 数据库类实例</span>
infolist <span>&#61;</span> <span>[</span><span>]</span>
dirName <span>&#61;</span> <span>&#39;E:/AllWorkSpace1/Pytharm/pythonProjectPaWeb/Testdemo&#39;</span><span># 保存目录</span>
<span>if</span> <span>not</span> os<span>.</span>path<span>.</span>exists<span>(</span>dirName<span>)</span><span>:</span>
    os<span>.</span>mkdir<span>(</span>dirName<span>)</span>

<span>def</span> <span>Select</span><span>(</span><span>)</span><span>:</span>
    name <span>&#61;</span> <span>&#39;杨洋迪丽热巴《烟火星辰》&#xff0c;用歌声致敬中国航天&#39;</span>
    <span># 需求3&#xff1a;数据库表中不能保存重复视频名字&#xff08;这里只是模拟&#xff09;</span>
    isSave <span>&#61;</span> ksmysql<span>.</span>IsSaveVideoByName<span>(</span>name<span>)</span>

    <span># 为了方便&#xff0c;默认为不存在&#xff0c;直接添加url到list中</span>
    mp4url <span>&#61;</span> <span>&#39;https://video.pearvideo.com/mp4/short/20220206/cont-1751191-15823342-hd.mp4&#39;</span>
    infolist<span>.</span>append<span>(</span><span>{</span><span>&#39;name&#39;</span><span>:</span> name<span>,</span> <span>&#39;videoUrl&#39;</span><span>:</span> mp4url<span>}</span><span>)</span>

<span>def</span> <span>SaveInfo</span><span>(</span>dic<span>)</span><span>:</span>
    name <span>&#61;</span> dic<span>[</span><span>&#39;name&#39;</span><span>]</span>
    pathName <span>&#61;</span> dirName <span>&#43;</span> <span>&#39;/&#39;</span> <span>&#43;</span> name <span>&#43;</span> <span>&#39;.mp4&#39;</span>
    url <span>&#61;</span> dic<span>[</span><span>&#39;videoUrl&#39;</span><span>]</span>
    <span>try</span><span>:</span>
        <span># if not os.path.exists(pathName):</span>
        mp4Data <span>&#61;</span> requests<span>.</span>get<span>(</span>url<span>&#61;</span>url<span>)</span><span>.</span>content <span># 从网络下载视频</span>
        <span>with</span> <span>open</span><span>(</span>pathName<span>,</span> <span>&#39;wb&#39;</span><span>)</span> <span>as</span> f<span>:</span><span># 需求1&#xff1a;视频保存在本地</span>
            f<span>.</span>write<span>(</span>mp4Data<span>)</span>
            <span>print</span><span>(</span>name<span>,</span> <span>&#34;下载完成&#34;</span><span>)</span>
        <span># else:</span>
        <span>#     print(name,&#39;已存在&#xff0c;无需下载&#39;)</span>
        <span># 需求2&#xff1a;视频的名字保存在数据库表中</span>
        ksmysql<span>.</span>SaveVideoInfo<span>(</span>name<span>)</span>
    <span>except</span> Exception <span>as</span> e<span>:</span>
        <span>print</span><span>(</span>name<span>,</span> <span>&#39;下载失败失败或者保存数据库失败&#39;</span><span>)</span>
        <span>print</span><span>(</span>e<span>)</span>
        traceback<span>.</span>print_exc<span>(</span><span>)</span>

<span>def</span> <span>Main</span><span>(</span><span>)</span><span>:</span>
    pool1 <span>&#61;</span> Pool<span>(</span><span>20</span><span>)</span> <span># 线程池</span>
    <span>for</span> cur <span>in</span> <span>range</span><span>(</span><span>0</span><span>,</span> <span>100</span><span>)</span><span>:</span>
        infolist<span>.</span>clear<span>(</span><span>)</span>
        Select<span>(</span><span>)</span>
        pool1<span>.</span><span>map</span><span>(</span>SaveInfo<span>,</span> infolist<span>)</span> <span># 使用多线程下载</span>
    pool1<span>.</span>close<span>(</span><span>)</span>
    pool1<span>.</span>join<span>(</span><span>)</span>

Main<span>(</span><span>)</span>
</code></pre>

<h2><a></a>二、报错及原因</h2>

<ul><li>常见错误<br> 1). Packet sequence number wrong<br> 2). Exception _mysql_exceptions.OperationalError: (2013, ‘Lost connection to MySQL server during query’)<br> 3). pymysql AttributeError: ‘NoneType‘ object has no attribute ‘settimeout‘</li>
<li>原因<br> <mark><strong>如上demo.py,是因为各个线程共享同一个数据库链接而导致的错误</strong></mark></li>
</ul>

<h2><a></a>三、解决方法</h2>

<h3><a></a>1.在每个execute前加上互斥锁</h3>

<p>如&#xff1a;</p>

<pre><code class="language-python"><span>.</span><span>.</span><span>.</span>同上
<span>import</span> threading
<span>class</span> <span>KsMySql</span><span>:</span>
    <span>def</span> <span>__init__</span><span>(</span>self<span>)</span><span>:</span>
        self<span>.</span>conn <span>&#61;</span> pymysql<span>.</span>Connect<span>(</span>host<span>&#61;</span><span>&#39;127.0.0.1&#39;</span><span>,</span> port<span>&#61;</span><span>3306</span><span>,</span> user<span>&#61;</span><span>&#39;root&#39;</span><span>,</span> password<span>&#61;</span><span>&#39;tiger&#39;</span><span>,</span> db<span>&#61;</span><span>&#39;pythonspider&#39;</span><span>,</span> charset<span>&#61;</span><span>&#39;utf8mb4&#39;</span><span>)</span> <span># 普通链接</span>
        self<span>.</span>cursor <span>&#61;</span> self<span>.</span>conn<span>.</span>cursor<span>(</span><span>)</span>
        self<span>.</span>lock <span>&#61;</span> threading<span>.</span>Lock<span>(</span><span>)</span><span># 实例化</span>

    <span># 是否保存过了通过视频名称查找, 返回true为不存在&#xff0c;false为存在</span>
    <span>def</span> <span>IsSaveVideoByName</span><span>(</span>self<span>,</span> filename<span>)</span><span>:</span>
        <span>try</span><span>:</span>
            self<span>.</span>lock<span>.</span>acquire<span>(</span><span>)</span> <span># 上锁</span>
            self<span>.</span>cursor<span>.</span>execute<span>(</span><span>&#39;select * from ksvideoinfo where filename &#61; &#34;%s&#34;&#39;</span> <span>%</span><span>(</span>filename<span>)</span><span>)</span>
            result <span>&#61;</span> self<span>.</span>cursor<span>.</span>fetchone<span>(</span><span>)</span>
            self<span>.</span>lock<span>.</span>release<span>(</span><span>)</span> <span># 解锁</span>
            <span>return</span> result <span>is</span> <span>not</span> <span>None</span>
        <span>except</span><span>:</span>
            <span>print</span><span>(</span><span>&#39;IsSaveVideoByName 查询错误&#39;</span><span>)</span>
            traceback<span>.</span>print_exc<span>(</span><span>)</span>
            <span>return</span> <span>True</span>
<span>.</span><span>.</span><span>.</span>同上
</code></pre>

<p>但经过我个人测试发现&#xff0c;没有用&#xff0c;还是会报新错&#xff0c;这个方法理论上是没问题的&#xff0c;但是在multiprocessing.dummy多线程情况下却不行。仅代表我个人想法&#xff0c;也许自己能力不足&#xff0c;哪里写错了</p>

<h3><a></a>2.在pool1.map(func, list)中参数的func函数中&#xff0c;实例化一个数据库对象</h3>

<pre><code class="language-python"><span>.</span><span>.</span><span>.</span>
<span>def</span> <span>SaveInfo</span><span>(</span>dic<span>)</span><span>:</span>
    ksmysql <span>&#61;</span> KsMySql<span>(</span><span>)</span><span># 数据库类实例</span>
    name <span>&#61;</span> dic<span>[</span><span>&#39;name&#39;</span><span>]</span>
    pathName <span>&#61;</span> dirName <span>&#43;</span> <span>&#39;/&#39;</span> <span>&#43;</span> name <span>&#43;</span> <span>&#39;.mp4&#39;</span>
    url <span>&#61;</span> dic<span>[</span><span>&#39;videoUrl&#39;</span><span>]</span>
    <span>try</span><span>:</span>
        <span># if not os.path.exists(pathName):</span>
        mp4Data <span>&#61;</span> requests<span>.</span>get<span>(</span>url<span>&#61;</span>url<span>)</span><span>.</span>content <span># 从网络下载视频</span>
        <span>with</span> <span>open</span><span>(</span>pathName<span>,</span> <span>&#39;wb&#39;</span><span>)</span> <span>as</span> f<span>:</span><span># 需求1&#xff1a;视频保存在本地</span>
            f<span>.</span>write<span>(</span>mp4Data<span>)</span>
            <span>print</span><span>(</span>name<span>,</span> <span>&#34;下载完成&#34;</span><span>)</span>
        <span># else:</span>
        <span>#     print(name,&#39;已存在&#xff0c;无需下载&#39;)</span>
        <span># 需求2&#xff1a;视频的名字保存在数据库表中</span>
        ksmysql<span>.</span>SaveVideoInfo<span>(</span>name<span>)</span>
    <span>except</span> Exception <span>as</span> e<span>:</span>
        <span>print</span><span>(</span>name<span>,</span> <span>&#39;下载失败失败或者保存数据库失败&#39;</span><span>)</span>
        <span>print</span><span>(</span>e<span>)</span>
        traceback<span>.</span>print_exc<span>(</span><span>)</span>
<span>.</span><span>.</span><span>.</span>
</code></pre>

<p>可以完美解决&#xff0c;因为这样每个线程都有自己的数据库链接对象。<br> 优点&#xff1a;简单、方便<br> 缺点&#xff1a;每调用SaveInfo函数一次就建立一个数据库链接&#xff0c;并函数结束时关闭链接&#xff0c;可能性能有损</p>

<h3><a></a>3.在KsMySql数据库链接类中使用数据库链接池获取链接&#xff0c;将pool链接池为类对象</h3>

<pre><code class="language-python"><span>.</span><span>.</span><span>.</span>
<span>from</span> dbutils<span>.</span>pooled_db <span>import</span> PooledDB

<span>class</span> <span>KsMySql</span><span>:</span>
    pool <span>&#61;</span> <span>None</span>
    <span>def</span> <span>__init__</span><span>(</span>self<span>)</span><span>:</span>
        <span># self.conn &#61; pymysql.Connect(host&#61;&#39;127.0.0.1&#39;, port&#61;3306, user&#61;&#39;root&#39;, password&#61;&#39;tiger&#39;, db&#61;&#39;pythonspider&#39;, charset&#61;&#39;utf8mb4&#39;) # 普通链接,每实例化一个对象就会新建一个链接</span>
        self<span>.</span>conn <span>&#61;</span> KsMySql<span>.</span>Getmysqlconn<span>(</span><span>)</span><span># 从链接池中获取链接</span>
        self<span>.</span>cursor <span>&#61;</span> self<span>.</span>conn<span>.</span>cursor<span>(</span><span>)</span>

    <span># 静态方法</span>
    <span>&#64;staticmethod</span>
    <span>def</span> <span>Getmysqlconn</span><span>(</span><span>)</span><span>:</span>
        <span>if</span> KsMySql<span>.</span>pool <span>is</span> <span>None</span><span>:</span>
            mysqlInfo <span>&#61;</span> <span>{</span>
                <span>&#34;host&#34;</span><span>:</span> <span>&#39;127.0.0.1&#39;</span><span>,</span>
                <span>&#34;user&#34;</span><span>:</span> <span>&#39;root&#39;</span><span>,</span>
                <span>&#34;passwd&#34;</span><span>:</span> <span>&#39;tiger&#39;</span><span>,</span>
                <span>&#34;db&#34;</span><span>:</span> <span>&#39;pythonspider&#39;</span><span>,</span>
                <span>&#34;port&#34;</span><span>:</span> <span>3306</span><span>,</span>
                <span>&#34;charset&#34;</span><span>:</span> <span>&#39;utf8mb4&#39;</span>
            <span>}</span>
            KsMySql<span>.</span>pool <span>&#61;</span> PooledDB<span>(</span>creator<span>&#61;</span>pymysql<span>,</span> mincached<span>&#61;</span><span>1</span><span>,</span> maxcached<span>&#61;</span><span>20</span><span>,</span> host<span>&#61;</span>mysqlInfo<span>[</span><span>&#39;host&#39;</span><span>]</span><span>,</span>
                              user<span>&#61;</span>mysqlInfo<span>[</span><span>&#39;user&#39;</span><span>]</span><span>,</span> passwd<span>&#61;</span>mysqlInfo<span>[</span><span>&#39;passwd&#39;</span><span>]</span><span>,</span> db<span>&#61;</span>mysqlInfo<span>[</span><span>&#39;db&#39;</span><span>]</span><span>,</span>
                              port<span>&#61;</span>mysqlInfo<span>[</span><span>&#39;port&#39;</span><span>]</span><span>,</span> charset<span>&#61;</span>mysqlInfo<span>[</span><span>&#39;charset&#39;</span><span>]</span><span>,</span> blocking<span>&#61;</span><span>True</span><span>)</span>
            <span>print</span><span>(</span>KsMySql<span>.</span>pool<span>)</span>
        <span># else:</span>
            <span># print(&#39;新KsMySql实例&#xff0c;从数据库链接池获取链接&#39;)</span>
        <span>return</span> KsMySql<span>.</span>pool<span>.</span>connection<span>(</span><span>)</span>
        <span>.</span><span>.</span><span>.</span>
         <span>def</span> <span>__del__</span><span>(</span>self<span>)</span><span>:</span>
            <span># 链接不是真正的被关闭&#xff0c;而是放回链接池中</span>
            self<span>.</span>cursor<span>.</span>close<span>(</span><span>)</span>
            self<span>.</span>conn<span>.</span>close<span>(</span><span>)</span>

<span>def</span> <span>SaveInfo</span><span>(</span>dic<span>)</span><span>:</span>
    ksmysql <span>&#61;</span> KsMySql<span>(</span><span>)</span><span># 同样要写上实例化数据库类对象</span>
    <span>.</span><span>.</span><span>.</span>
<span>.</span><span>.</span><span>.</span>
</code></pre>

<p>注意</p>

<pre><code class="language-python">KsMySql<span>.</span>pool <span>&#61;</span> PooledDB<span>(</span>creator<span>&#61;</span>pymysql<span>,</span> mincached<span>&#61;</span><span>1</span><span>,</span> maxcached<span>&#61;</span><span>20</span><span>,</span> host<span>&#61;</span>mysqlInfo<span>[</span><span>&#39;host&#39;</span><span>]</span><span>,</span>
                              user<span>&#61;</span>mysqlInfo<span>[</span><span>&#39;user&#39;</span><span>]</span><span>,</span> passwd<span>&#61;</span>mysqlInfo<span>[</span><span>&#39;passwd&#39;</span><span>]</span><span>,</span> db<span>&#61;</span>mysqlInfo<span>[</span><span>&#39;db&#39;</span><span>]</span><span>,</span>
                              port<span>&#61;</span>mysqlInfo<span>[</span><span>&#39;port&#39;</span><span>]</span><span>,</span> charset<span>&#61;</span>mysqlInfo<span>[</span><span>&#39;charset&#39;</span><span>]</span><span>,</span> blocking<span>&#61;</span><span>True</span><span>)</span>
<span>&#39;&#39;&#39;
blocking参数&#xff0c;代表当链接都被占用了&#xff0c;是否等待新的空闲链接
True &#xff1a;等待&#xff0c; 可能影响程序速度
False&#xff1a;不等待,&#xff08;个人猜测。。好像是代表同用已占有的数据库链接对象&#xff0c;会重复一开始的报错&#xff09;&#xff0c;反正会报错&#xff0c;最好写成True
&#39;&#39;&#39;</span>
</code></pre>

<p>可以完美解决&#xff0c;因为这样每个线程也都有自己的数据库链接对象。<br> 优点&#xff1a;从链接池中获取自己的链接&#xff0c;优化点性能把<br> 缺点&#xff1a;代码稍微复杂&#xff0c;坑多。。。</p>
