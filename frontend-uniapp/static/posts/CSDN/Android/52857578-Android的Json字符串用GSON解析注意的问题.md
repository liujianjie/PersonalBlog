<h2>第一次写博客&#xff0c;主要是做笔记和分享&#xff0c;希望和我遇到同样问题的人能快速解决不必花费更多时间和精力</h2>


<div><br>

</div>


<div>我们通过Android的网络请求&#xff0c;请求服务器返回的字符串用GSON解析的代码为&#xff1a;<pre><code class="language-java">bean results &#61; new Gson().fromJson(content, bean.class);</code></pre>
<br>

</div>


<div>这我们都知道&#xff0c;我就提出一些我遇到解析的问题来&#xff1a;</div>


<div><br>

</div>


<div>1.能解析&#xff0c;但获取的值为null</div>


<div><br>

</div>


<div>   这我们就得看json字符串了&#xff0c;假设json字符串为&#xff1a;{&#34;result&#34;:1},</div>


<div><br>

</div>


<div>   这是最简单的 但是我们也用GSON解析,并创建实体类 &#xff1a;private int Result; <br>

</div>


<div><br>

</div>


<div>   这样的的话就解释了为什么获取为null了&#xff0c;因为这个result在bean中定义的不与json字符串定义的属性相同,所以必须把 Result写成小写</div>


<div><br>

</div>


<div>   或者&#xff1a;</div>


<div><span></span>在 哪个bean中 写入&#xff1a;&#64;SerializedName(&#34;result&#34;)  要问为啥 我也不知道。</div>


<div><pre><code class="language-java">&#64;SerializedName(&#34;result&#34;)//设置
private int Result;</code></pre>
<br>

</div>


<div><br>

</div>


<div>2.解析错误&#xff0c;直接报错 &#xff0c;不抛异常</div>


<div><br>

</div>


<div>  这可能是因为传的json中有 date转成long的字符&#xff0c;在用这个代码解析 而在bean中却指定为date则是会出现这种情况的&#xff0c;<span>我们则需把date类型换成long类型即可</span>。</div>


<div><br>

</div>


<div>附加&#xff1a;long转日期的string类型</div>


<div>//Date date &#61; new Date(long值); <span> </span>String类型和int类型可以通过强转得到long值&#xff0c;必须得为long值 string类型和int类型不行<br>

//String str &#61; new SimpleDateFormat(&#34;yyyy-MM-dd HH:mm:ss&#34;).format(date); 这个格式是必须得&#xff0c;假如月的部分MM为小写则实际输出为00&#xff0c;如果小时HH写为hh则可能为00或者12<br>

</div>


<div><br>

</div>


<div>注&#xff1a;我只是做做笔记 </div>


<div><br>

</div>


<div><br>

</div>
