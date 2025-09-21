---
layout: layouts/base.jsx
title: Home - The Tin Can Report
---

# Welcome to The Tin Can Report

{% assign posts = collections.posts | reverse %}
{% for post in posts %}
- [{{ post.data.title }}]({{ post.url }}) - {{ post.date | date: "%B %d, %Y" }}
{% endfor %}
