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
  <h3>Second Place, CVPR 2024 V3Det Challenge</h3>
  <p>Open Vocabulary Object Detection Track</p>
  <p class="award-meta"><time datetime="2024">2024</time> · Team TCSVT · Team member order <strong>2/7</strong> · <a href="https://arxiv.org/pdf/2406.11739#page=2">Link</a></p>
</div>

<div class="award-entry">
  <h3>Third Place, CVPR 2024 V3Det Challenge</h3>
  <p>Vast Vocabulary Object Detection Track</p>
  <p class="award-meta"><time datetime="2024">2024</time> · Team TCSVT · Team member order <strong>2/7</strong> · <a href="https://arxiv.org/pdf/2406.11739#page=2">Link</a></p>
</div>

<div class="award-entry">
  <h3>National First Prize in the 17th “Challenge Cup” Special Track</h3>
  <p>National College Students’ Extracurricular Academic Science and Technology Competition, “Jiebang Guashuai” Special Track.</p>
  <p>Project · Aoxiang Operations and Maintenance Management Software</p>
  <p class="award-meta"><time datetime="2021">2021</time> · Team member order <strong>1/4</strong> · <a href="https://news.nwpu.edu.cn/info/1002/81309.htm">Link</a></p>
</div>
