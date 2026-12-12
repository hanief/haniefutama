---
layout: page
title: Projects
subtitle: "Software, open-source code, and community initiatives I have built or helped start."
permalink: /projects/
description: "Showcase of projects, websites, and open-source code by Hanief Utama."
---

{% assign projects = site.posts | where: 'category', 'project' %}

<section class="project-section" aria-labelledby="products-heading">
  <h2 id="products-heading" class="section-label">Products &amp; Initiatives</h2>
  <ul class="project-list">
    {% for post in projects %}
      {% unless post.link contains 'github.com' %}
        {% assign clean_host = post.link | remove: 'https://' | remove: 'http://' | remove: 'www.' %}
        {% assign last_ch = clean_host | slice: -1, 1 %}
        {% if last_ch == '/' %}
          {% assign host_len = clean_host | size | minus: 1 %}
          {% assign clean_host = clean_host | slice: 0, host_len %}
        {% endif %}
        <li class="project-item">
          <div class="project-header">
            <h3 class="project-title">
              <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
            </h3>
            <span class="project-year">{{ post.date | date: "%Y" }}</span>
          </div>
          {% if post.description %}
            <p class="project-description">{{ post.description }}</p>
          {% endif %}
          <div class="project-links">
            {% if post.link %}
              <a class="project-link" href="{{ post.link }}" target="_blank" rel="noopener noreferrer">
                <span>{{ clean_host }}</span>
                <span aria-hidden="true">↗</span>
              </a>
            {% endif %}
            <a class="project-notes-link" href="{{ post.url | relative_url }}">Notes</a>
          </div>
        </li>
      {% endunless %}
    {% endfor %}
  </ul>
</section>

<section class="project-section" aria-labelledby="code-heading">
  <h2 id="code-heading" class="section-label">Open Source &amp; Code</h2>
  <ul class="project-list">
    {% for post in projects %}
      {% if post.link contains 'github.com' %}
        <li class="project-item">
          <div class="project-header">
            <h3 class="project-title">
              <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
            </h3>
            <span class="project-year">{{ post.date | date: "%Y" }}</span>
          </div>
          {% if post.description %}
            <p class="project-description">{{ post.description }}</p>
          {% endif %}
          <div class="project-links">
            <a class="project-link" href="{{ post.link }}" target="_blank" rel="noopener noreferrer">
              <span>Source on GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a class="project-notes-link" href="{{ post.url | relative_url }}">Notes</a>
          </div>
        </li>
      {% endif %}
    {% endfor %}
  </ul>
</section>

<p class="projects-footnote">
  More experiments and repositories are available on
  <a href="{{ site.author.github }}" target="_blank" rel="noopener noreferrer">GitHub</a>.
</p>
