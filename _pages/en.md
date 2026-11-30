---
layout: default
permalink: /
lang: en
---

## Biography
{: #about-me }

I am **Bosong Chai** (柴博松, born 1996), a fourth-year Ph.D. Candidate in the College of Computer Science and Technology at Zhejiang University. I conduct my research at the <strong class="lab-name">State Key Laboratory of Brain-Machine Intelligence</strong> under the joint supervision of Qian Zheng and Gang Pan. My research interests include brain-inspired computing, post-training of large models, spiking neural networks, and computer vision.

## News
{: #news }

<div class="news-panel" role="region" aria-labelledby="news" tabindex="0">
  <ul class="news-list">
    {% for update in site.data.news %}
    <li>
      <time datetime="{{ update.date | escape }}">{{ update.label | escape }}</time>
      <div>{{ update.text | markdownify }}</div>
    </li>
    {% endfor %}
  </ul>
</div>

## Education
{: #education }

{% include education.html %}

{% include publications.html %}

## Award
{: #award }

<div class="award-entry">
  <h3>National First Prize, 17th “Challenge Cup”</h3>
  <p>National College Students’ Extracurricular Academic Science and Technology Competition, “Jiebang Guashuai” Special Track.</p>
  <p>Project · Aoxiang Operations and Maintenance Management Software</p>
  <p class="award-meta"><a href="https://news.nwpu.edu.cn/info/1002/78907.htm"><time datetime="2021">2021</time></a> · Team member order <strong>1/4</strong> · <a href="https://news.nwpu.edu.cn/info/1002/81309.htm">University report</a></p>
</div>
