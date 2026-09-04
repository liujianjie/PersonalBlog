<p></p>

<div>
 <h4>文章目录</h4>

 <ul>
  <li><a href="#_2" rel="noopener noreferrer">相关网址</a></li>

  <li><a href="#_16" rel="noopener noreferrer">前言</a></li>

  <li><a href="#_28" rel="noopener noreferrer">基本实现画一个圆步骤</a></li>

  <li>
   <ul>
    <li><a href="#1_30" rel="noopener noreferrer">1.初步-根据长度绘画圆</a></li>

    <li><a href="#21lengthuv_52" rel="noopener noreferrer">2.初步-根据1-length(uv)绘画圆</a></li>

    <li><a href="#3_72" rel="noopener noreferrer">3.正式-绘画白色形状的圆</a></li>

    <li>
     <ul>
      <li><a href="#1if_74" rel="noopener noreferrer">(1)if逻辑代码实现</a></li>

      <li><a href="#2shaderstep_92" rel="noopener noreferrer">(2)用shader的step函数</a></li>

     </ul>
 </li>

   </ul>
 </li>

  <li><a href="#_116" rel="noopener noreferrer">完善圆-实现绘画手环圆</a></li>

  <li>
   <ul>
    <li><a href="#1if_118" rel="noopener noreferrer">1.if逻辑代码实现</a></li>

    <li><a href="#2stepif_151" rel="noopener noreferrer">2.用step函数代替if</a></li>

   </ul>
 </li>

  <li><a href="#smoothstepstep_196" rel="noopener noreferrer">用smoothstep代替step函数</a></li>

  <li>
   <ul>
    <li><a href="#1smoothstep_198" rel="noopener noreferrer">1.smoothstep函数</a></li>

    <li><a href="#2smoothstep_234" rel="noopener noreferrer">2.使用smoothstep</a></li>

    <li><a href="#3shader_250" rel="noopener noreferrer">3.完善shader代码</a></li>

   </ul>
 </li>

  <li><a href="#smoothstepBug_316" rel="noopener noreferrer">用smoothstep的小Bug</a></li>

  <li>
   <ul>
    <li><a href="#1Bug_318" rel="noopener noreferrer">1.Bug说明</a></li>

    <li><a href="#2_341" rel="noopener noreferrer">2.解决方法</a></li>

    <li>
     <ul>
      <li><a href="#_343" rel="noopener noreferrer">方法一</a></li>

      <li><a href="#_362" rel="noopener noreferrer">方法二</a></li>

     </ul>
 </li>

   </ul>
 </li>

  <li><a href="#smoothstepedg0_edg1_distance_443" rel="noopener noreferrer">测试smoothstep(edg0, edg1, distance)</a></li>

  <li>
   <ul>
    <li><a href="#edge0__edge1edge0__edge1smoothstep_444" rel="noopener noreferrer">edge0 &lt; edge1与edge0 &gt; edge1，smoothstep函数的意义不同</a></li>

    <li><a href="#edge0edge1_495" rel="noopener noreferrer">edge0=edge1</a></li>

   </ul>
 </li>

 </ul>

</div>

<p></p>

<h2><a></a>相关网址</h2>

<p>Cherno原视频网址：https://www.youtube.com/watch?v=xf7Y988cPRk</p>

<p>shader网站：https://www.shadertoy.com/</p>

<p>GLSL函数解释网址：https://docs.gl/</p>

<blockquote>
 <p>此文是记录对第一个网址学习的笔记和思考的过程。</p>

 <p>鄙人作为shader初学者，文中应该会有错误，欢迎指正。</p>

</blockquote>

<h2><a></a>前言</h2>

<ul>
 <li> <p>基本思路</p>
 <p>用Quad顶点包围一个范围作为画布（Canvas）用glsl控制画出一个圆内alpha为1，圆外的范围的alpha为0。<br> <img src="/static/images/csdn/128875403/f62cfe7de2458a37.png" alt="在这里插入图片描述" loading="lazy"></p>
 </li>

 <li> <p>如何控制在圆内的alpha为1，圆外的alpha为0</p>
 <p>用当前坐标点距离原点的长度、step函数来控制</p>
 </li>

</ul>

<h2><a></a>基本实现画一个圆步骤</h2>

<h3><a></a>1.初步-根据长度绘画圆</h3>

<ul>
 <li>shader和效果图</li>

</ul>

<p><img src="/static/images/csdn/128875403/39a13b8c3a016dd9.png" alt="在这里插入图片描述" loading="lazy"></p>

<ul>
 <li> <p>说明</p>

  <ol>
   <li> <p>uv相当于在xy坐标系的坐标，xy坐标系的原点在中心</p>
 </li>

   <li> <p>length(uv) = sqrt(u*u+v*v) 即长度</p>
 </li>

   <li> <p>原点的坐标是(0, 0)，distance是0，所以是黑色</p>
 <p>假设x点(0, 0.5), distance是0.5，所以是灰色</p>
 </li>

  </ol>
 <p>所以形成</p>

  <ul>
   <li>靠近原点的颜色是黑色</li>

   <li>远离原点的颜色是灰色</li>

  </ul>
 </li>

</ul>

<h3><a></a>2.初步-根据1-length(uv)绘画圆</h3>

<ul>
 <li> <p>shader+效果图<br> <img src="/static/images/csdn/128875403/2840bbd56010488a.png" alt="在这里插入图片描述" loading="lazy"></p>
 </li>

 <li> <p>说明</p>
 <p>distance= 1-length(uv);</p>
 <p>原点的坐标是(0, 0)，length(uv)是0，被1减去后，是白色1</p>
 <p>假设边缘点x(0, 1), length(uv)是1，被1减去后，是黑色0</p>
 <p>所以形成翻转颜色的效果</p>

  <ul>
   <li> <p>原先靠近圆心是黑色0，远离圆心逐渐递增到白色1</p>
 </li>

   <li> <p>现在靠近圆心是白色1，远离圆心逐渐递减到黑色0</p>
 </li>

  </ul>
 </li>

</ul>

<h3><a></a>3.正式-绘画白色形状的圆</h3>

<h4><a></a>(1)if逻辑代码实现</h4>

<ul>
 <li>shader代码+效果图</li>

</ul>

<p><img src="/static/images/csdn/128875403/6444dc674f380b04.png" alt="在这里插入图片描述" loading="lazy"></p>

<ul>
 <li> <p>说明</p>
 <pre><code class="language-cpp"><span>if</span><span>(</span>distance <span>&gt;</span> <span>0.0</span><span>)</span><span>{

     </span>
    distance <span>=</span> <span>1.0</span><span>;</span>
<span>}</span>
</code></pre>
 <p>表示原先大于0.0的颜色都白色，<strong>即灰色都是白色</strong></p>
 </li>

</ul>

<h4><a></a>(2)用shader的step函数</h4>

<ul>
 <li>shader代码+效果图</li>

</ul>

<p><img src="/static/images/csdn/128875403/68ae17d69de2d45e.png" alt="在这里插入图片描述" loading="lazy"></p>

<ul>
 <li> <p>说明</p>
 <p>step(edge0, x); x&lt;edge0 返回0，x&gt;edge0 返回1</p>
 <p>step函数作用同</p>
 <pre><code class="language-cpp"><span>if</span><span>(</span>distance <span>&gt;</span> <span>0.0</span><span>)</span><span>{

     </span>
    distance <span>=</span> <span>1.0</span><span>;</span>
<span>}</span>
</code></pre>
 <p>step(0, x);函数图像</p>
 <p><img src="/static/images/csdn/128875403/b8511b0e37447362.png" alt="在这里插入图片描述" loading="lazy"><br> 从线性变成阶梯型</p>
 </li>

</ul>

<h2><a></a>完善圆-实现绘画手环圆</h2>

<h3><a></a>1.if逻辑代码实现</h3>

<ul>
 <li>shader+效果</li>

</ul>

<p><img src="/static/images/csdn/128875403/070782a30e7e96a9.png" alt="在这里插入图片描述" loading="lazy"></p>

<ul>
 <li> <p>说明</p>

  <ul>
   <li> <p>原本靠近圆心的distance为1，颜色为白色1，远离圆心的distance逐渐从1降为0，颜色从白色1到黑色0。</p>
 <p>但经历下面代码后成上图所示</p>
 <pre><code class="language-cpp"><span>if</span><span>(</span>distance <span>&gt;</span> <span>0.1</span><span>)</span><span>{

       </span>
    col <span>=</span> <span>vec3</span><span>(</span><span>0.0</span><span>)</span><span>;</span>
<span>}</span>
</code></pre>
 </li>

   <li> <p>被白色包围的黑色范围形成说明</p>
 <p>以圆心为出发点，length(uv)在(0, 0.9)范围内的distance为(1, 0.1)，满足if条件，使颜色为黑色0。</p>
 </li>

   <li> <p>白色范围</p>
 <p>以圆心为出发点，length(uv)在(0.9, 1)范围内的distance为(0.1, 0)，不满足if条件，使颜色依旧是白色0。</p>
 </li>

   <li> <p>白色外面的黑色范围形成说明</p>
 <p>以圆心为出发点，length(uv)在(1, 1.1)范围内的distance为(0, -0.1)，虽然不满足if条件不受第13行if代码块的影响，但是受第12行代码step函数的影响，早已为黑色。</p>
 </li>

  </ul>
 <p>所以白色范围length为(0.9, 1)</p>
 </li>

</ul>

<h3><a></a>2.用step函数代替if</h3>

<ul>
 <li>shader+效果</li>

</ul>

<p><img src="/static/images/csdn/128875403/02e5a9f5b7150398.png" alt="在这里插入图片描述" loading="lazy"></p>

<ul>
 <li> <p>说明</p>

  <ul>
   <li> <p>col *= vec3(1.0 - step(0.02, distance))的作用相当于</p>
 <pre><code class="language-cpp"><span>if</span><span>(</span>distance <span>&gt;</span> <span>0.1</span><span>)</span><span>{

       </span>
    col <span>=</span> <span>vec3</span><span>(</span><span>0.0</span><span>)</span><span>;</span>
<span>}</span>
</code></pre>
 </li>

   <li> <p>设第13行*以的中间值c2如下</p>
 <pre><code class="language-cpp">c2 <span>=</span> <span>vec3</span><span>(</span><span>1</span> <span>-</span> <span>step</span><span>(</span><span>0.02</span><span>,</span> distance<span>)</span><span>)</span><span>;</span><span>// step(0.02, distance)使得大于0.02的为1，小于0.02的为0</span>
</code></pre>
 </li>

   <li> <p>c2的值</p>
 <p>以圆心为出发点，length(uv)在(0, 0.98)范围内的distance为(1, 0.02)，step(0.02, distance)后为1，被1减去后，为黑色0</p>
 <p>以圆心为出发点，length(uv)在(0.98, 1)范围内的distance为(0.02, 0)，step(0.02, distance)后为0，被1减去后，为白色1</p>
 </li>

   <li> <p>col的值-第11行的代码，并执行第13行的*代码</p>
 <pre><code class="language-cpp">vec3 col <span>=</span> <span>vec3</span><span>(</span><span>step</span><span>(</span><span>0.0</span><span>,</span> distance<span>)</span><span>)</span><span>;</span>
col <span>*=</span> c2<span>;</span>
</code></pre>
 <p>以圆心为出发点，length(uv)在(0, 0.98)范围内的distance为(1, 0.02)的col是白色1，与上述同范围的c2黑色0相乘为0黑色。</p>
 <p>以圆心为出</p>
</li>

  </ul>
</li>

</ul>
