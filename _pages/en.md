---
layout: default
permalink: /
lang: en
---

## Biography
{: #about-me }

I am **Bosong Chai** (柴博松, born 1996), a fourth-year Ph.D. Candidate in the College of Computer Science and Technology at Zhejiang University. I conduct my research at the <strong class="lab-name">State Key Laboratory of Brain-Machine Intelligence</strong> under the joint supervision of Qian Zheng and Gang Pan.

My research interests include brain-inspired computing, post-training of large models, spiking neural networks, and computer vision.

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

## Challenge
{: #challenge }

## Award
{: #award }
