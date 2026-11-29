---
layout: default
permalink: /
lang: en
---

## Biography
{: #about-me }

**Bosong Chai** (柴博松, born 1996) is a fourth-year Ph.D. candidate in the College of Computer Science and Technology at Zhejiang University. Chai conducts doctoral research at the <strong class="lab-name">State Key Laboratory of Brain-Machine Intelligence</strong> under the joint supervision of Qian Zheng and Gang Pan.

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

## Challenge Award
{: #challenge-award }

{% include publications.html %}

## Projects
{: #projects }

I built this site with Jekyll and the Minimal Light theme.
