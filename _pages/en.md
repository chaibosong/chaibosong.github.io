---
layout: default
permalink: /
lang: en
---

## Biography
{: #about-me }

I am **Bosong Chai**, a Ph.D. Candidate in the College of Computer Science and Technology at Zhejiang University. I conduct my research at the <strong class="lab-name">State Key Laboratory of Brain-Machine Intelligence</strong> under the joint supervision of [Qian Zheng](https://q-zh.github.io/) and [Gang Pan](https://scholar.google.com/citations?user=NWqnXNEAAAAJ&hl=en). I received my master’s degree in Software Engineering from the School of Software at Northwestern Polytechnical University under the supervision of [Xuan Nie](https://teacher.nwpu.edu.cn/niexuan.html). I earned my Bachelor of Science degree from the School of Information Science and Engineering at Lanzhou University. I also worked as a Research Assistant at the Institute for Infocomm Research (I²R), A*STAR, Singapore, under the supervision of [Weimin Huang](https://scholar.google.com/citations?user=KRxoQtIAAAAJ&hl=zh-CN&oi=ao). My research interests include brain-inspired computing, large language model (LLM) post-training, spiking neural networks, and computer vision.

I have published **over 20 papers** in SCI-indexed journals and international conferences. My publications have received **{{ site.data.research_metrics.citation_display }} citations** on [Google Scholar]({{ site.author.scholar }} "Citation metrics recorded in November 2026") (h-index: **{{ site.data.research_metrics.h_index }}**; i10-index: **{{ site.data.research_metrics.i10_index }}**). I have served as a reviewer for journals such as [*IEEE TGRS*](https://www.grss-ieee.org/publications/transactions-on-geoscience-remote-sensing/ "IEEE Transactions on Geoscience and Remote Sensing"), [*IEEE TCSVT*](https://ieee-cas.org/publication/tcsvt "IEEE Transactions on Circuits and Systems for Video Technology"), [*IEEE RA-L*](https://www.ieee-ras.org/publications/ieee-robotics-and-automation-letters/ "IEEE Robotics and Automation Letters"), [*IEEE GRSM*](https://www.grss-ieee.org/publications/geoscience-and-remote-sensing-magazine/ "IEEE Geoscience and Remote Sensing Magazine"), [*Pattern Recognition*](https://www.sciencedirect.com/journal/pattern-recognition), and [*BSPC*](https://www.sciencedirect.com/journal/biomedical-signal-processing-and-control "Biomedical Signal Processing and Control").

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
  <h3>CVPR 2024 V3Det Challenge</h3>
  <p><strong>Second Place</strong> · Open Vocabulary Object Detection Track</p>
  <p><strong>Third Place</strong> · Vast Vocabulary Object Detection Track</p>
  <p class="award-meta"><time datetime="2024">2024</time> · Team TCSVT · Team member order <strong>2/7</strong> · <a href="https://arxiv.org/pdf/2406.11739#page=2">Link</a></p>
</div>

<div class="award-entry">
  <h3>Outstanding Graduate Student</h3>
  <p>Zhejiang University</p>
  <p class="award-meta">Academic year 2023–2024</p>
</div>

<div class="award-entry">
  <h3>First-Class Academic Scholarship</h3>
  <p>Northwestern Polytechnical University</p>
  <p class="award-meta">Academic year 2022–2023</p>
</div>

<div class="award-entry">
  <h3>Amazon Web Services AI for Good 2022</h3>
  <p><strong>Third Prize</strong> · Remote Sensing Optical Image Object Detection Challenge</p>
  <p class="award-meta"><time datetime="2022">2022</time> · Team member order <strong>1/5</strong> · Prize: RMB 10,000 · <a href="https://challenge.datacastle.cn/v3/news-detail.html?id=180">Link</a></p>
</div>

<div class="award-entry">
  <h3>National First Prize in the 17th “Challenge Cup”</h3>
  <p>National College Students’ Extracurricular Academic Science and Technology Competition — “Unveiling and Commanding” Special Competition.</p>
  <p>Project · Aoxiang Operations and Maintenance Management Software</p>
  <p class="award-meta"><time datetime="2021">2021</time> · Team member order <strong>1/4</strong> · <a href="https://news.nwpu.edu.cn/info/1002/81309.htm">Link</a></p>
</div>
