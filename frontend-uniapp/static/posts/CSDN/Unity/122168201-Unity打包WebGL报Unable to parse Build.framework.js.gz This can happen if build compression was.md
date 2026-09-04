<p>Unity版本&#xff1a;2020.3(LTS)</p>

<p>0.错误完整信息&#xff1a;</p>

<p>Unable to parse Build/*.framework.js.gz! This can happen if build compression was enabled but web server hosting the content was misconfigured to not serve the file with HTTP Response Header &#34;Content-Encoding: gzip&#34; present. Check browser Console and Devtools Network tab to debug.</p>

<p><img src="/static/images/csdn/122168201/780ea84dd762a56e.png" loading="lazy"></p>

<p></p>

<p>1.解决方法&#xff0c;在Unity的WebGL Player Settings中的Publishing settings选项卡中&#xff0c;把<strong>Decompression Fallback</strong> 选项勾上即可。</p>

<p><img src="/static/images/csdn/122168201/df78e6889ad09e88.png" loading="lazy"></p>

<p></p>

<p>2.Decompression Fallback官方解释 </p>

<p><img src="/static/images/csdn/122168201/79a8b43683da80a4.png" loading="lazy"></p>

<p>链接&#xff1a;<a href="https://docs.unity3d.com/Manual/class-PlayerSettingsWebGL.html" rel="noopener noreferrer">Unity - Manual: WebGL Player settings</a></p>
