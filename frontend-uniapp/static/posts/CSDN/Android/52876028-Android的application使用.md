<h2><span>写这篇博客&#xff0c;是为了做笔记。。。</span></h2>


<div><span><br>

</span></div>


<div><span>1.application 的创建</span></div>


<div><span><br>

</span></div>


<div><span>   新建一个类继承 application 即可 完成创建&#xff0c;oncreate方法重不重写都不影响&#xff0c;这只是会在这个应用一开始使用时会调用这个方法</span></div>


<div><span><br>

</span></div>


<div><span>   </span><pre><code class="language-java">package com.example.t11;

import android.app.Application;
</code></pre>
<pre><code class="language-java">public class TestApplication extends Application{

    &#64;Override
    public void onCreate() {
        // TODO 自动生成的方法存根
        super.onCreate();
    }

}</code></pre>
</div>


<div><span>2.必须在manifest文件中配置它</span></div>


<div><span><br>

</span></div>


<div><span>   如上代码&#xff0c;这个java类属于 com.example.t11包下&#xff0c;我们就在 这个t11项目的application标签中配置这个TestApplication类即可完成全局使用的application</span></div>


<div><br>

</div>


<div><span></span><pre><code class="language-java">&lt;application
        android:allowBackup&#61;&#34;true&#34;
        android:icon&#61;&#34;&#64;drawable/ic_launcher&#34;
        android:label&#61;&#34;&#64;string/app_name&#34;
        android:theme&#61;&#34;&#64;style/AppTheme&#34;
        android:name&#61;&#34;com.example.t11.TestApplication&#34; &gt;....&lt;/application&gt;</code></pre>
<br>

</div>


<div><span>3.例子</span></div>


<div><span><br>

</span></div>


<div><span>   在TestApplication类中写入 属性&#xff0c;像写bean一样的属性</span></div>


<div><span><br>

</span></div>


<div><span>   </span><pre><code class="language-java">package com.example.t11;

import android.app.Application;

public class TestApplication extends Application{

    private static int skip;

    &#64;Override
    public void onCreate() {
        // TODO 自动生成的方法存根
        super.onCreate();
    }
    public static int getSkip() {
        return skip;
    }
    public static void setSkip(int skip) {
        TestApplication.skip &#61; skip;
    }
}</code></pre>
<br>

</div>


<div><span>使用&#xff1a;和bean差不多</span></div>


<div><span><br>

</span></div>


<div><span></span><pre><code class="language-java">    protected void onCreate(Bundle savedInstanceState) {
        Log.v(TAG, &#34;onCreate()&#34;);
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);</code></pre>
<pre><code class="language-java">&lt;span style&#61;&#34;white-space:pre&#34;&gt;        &lt;/span&gt;int i&#61;0;
        TestApplication.setSkip(4);
        i&#61;TestApplication.getSkip();

    }</code></pre>
如上 i的值便为4 &#xff0c; 我们可以从一个activity中设置这个值&#xff08;set方法&#xff09;&#xff0c;在另一个activity中获取&#xff08;get方法&#xff09;。</div>


<div><br>

</div>


<div><br>

</div>


<div>另外&#xff1a;根据我学习&#xff21;&#xff4e;&#xff44;&#xff52;&#xff4f;&#xff49;&#xff44;的经验如果用手机连接电脑开启的&#xff57;&#xff49;&#xff46;&#xff49;与电脑保持同一网段才能访问到电脑数据库&#xff0c;而用电脑开启&#xff57;&#xff49;&#xff46;&#xff49;的软件有很多&#xff0c;诸如&#xff1a;&#xff57;&#xff49;&#xff46;共享精灵&#xff0c;&#xff57;&#xff49;&#xff46;&#xff49;共享大师&#xff0c;猎豹免费&#xff57;&#xff49;&#xff46;&#xff49;。在这里我说一下我遇到的问题&#xff0c;就是如果用&#xff57;&#xff49;&#xff46;&#xff49;共享精灵这个软件开启&#xff57;&#xff49;&#xff46;&#xff49;而会让&#xff4f;&#xff52;&#xff41;&#xff43;&#xff4c;&#xff45;连接不上　就是&#xff57;&#xff49;&#xff46;&#xff49;共享精灵这个软件会占用&#xff11;&#xff15;&#xff12;&#xff11;端口&#xff0c;使不能同时开启&#xff57;&#xff49;&#xff46;&#xff49;的同时访问数据库&#xff0c;所以我说&#xff57;&#xff49;&#xff46;&#xff49;共享精灵他就是个呵呵&#xff0c;而且用&#xff57;&#xff49;&#xff46;&#xff49;共享精灵还会让手机访问电脑数据库时　多次不对　不用多次&#xff0c;&#xff13;&#xff10;几次就会让程序崩溃　就是访问不到数据&#xff0c;而我换成猎豹&#xff57;&#xff49;&#xff46;&#xff49;就不会了。</div>


<div><br>

</div>


<div><span>完。<br>

<br>

</span></div>


<div><span><br>

</span></div>


<div><br>

</div>


<div>    </div>
