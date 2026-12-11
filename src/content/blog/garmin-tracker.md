---
title: "Building personal software with agents: Garmin Tracker"
description: "Personal software built with agents: Garmin data reviews, a dashboard, Mac menu bar stats and live heart rate."
pubDate: 2026-12-11
draft: false
---

I've been loving using agents this year to build software for myself and my family. It feels like we've crossed a threshold: for many everyday apps, agents can handle the implementation fully while I focus on deciding what to build and testing that it works. It really feels like a golden age for personal software. It's so freeing to build just the features I need, without having to cater to a wider user base or commit to supporting it for years.

[Garmin Tracker](https://github.com/bhavikm/garmin-tracker) has been a particularly fun and useful project I've been working on and open sourcing now. It brings together a few things I've wanted: access to my fitness data for my agents, useful stats in my Mac menu bar, and live heart rate on my desktop.

It collects data from Garmin (via the new [Personal API](https://developer.garmin.com/gc-developer-program/personal/personal-api)) and keeps a copy on your computer or in your own free Cloudflare account. That includes sleep, steps, heart rate, stress, Body Battery and activities.

For me, the most useful part is being able to ask an agent questions about that history. Am I sleeping better on days I exercise? How does this week compare with my usual pattern? You can set up regular reviews with an agent like Codex or Claude Code to help keep an eye on changes over time.

It gets more interesting when you give your agent other context. You could compare busy weeks in your calendar with sleep and stress, or bring in notes about caffeine, travel and other health data. These are comparisons you can explore with your agent, and patterns to investigate rather than proof of what caused them.

There's also a dashboard for browsing trends, comparing metrics and looking through activities. It puts recent numbers alongside your averages so you can see how they compare with your own history.

![Dashboard showing daily stats, recent trends and personal averages](../../assets/blog/garmin-tracker/dashboard-overview.png)

The Mac menu bar app keeps a few key stats in view all day. I can glance at my steps, recent heart rate, Body Battery and sleep score while I'm working. You can choose which numbers appear and click through for more detail.

![Steps, recent heart rate, Body Battery and sleep score beside the Mac clock](../../assets/blog/garmin-tracker/menubar-bar.png)

The live heart-rate view is something I've wanted to experiment with for years. It reads directly from a compatible watch or chest strap over Bluetooth and shows your heart rate in the menu bar or a floating window.

![Floating live heart-rate window with the current reading and session chart](../../assets/blog/garmin-tracker/menubar-live-window-dark.png)

During a stressful meeting, could I notice my heart rate rising, slow my breathing and see how it responds? It's a simple way to experiment with [biofeedback](https://www.mayoclinic.org/tests-procedures/biofeedback/about/pac-20384664) - this is an idea I've wanted to try for years!

I've built this around what I find useful, but hopefully others will find parts of it useful too. The [code is on GitHub under the MIT licence](https://github.com/bhavikm/garmin-tracker). Try it as it is, or ask your own agent to help make it work the way you want. Hope someone finds this useful!

This is just one application in my personal software suite. Others I've been working on include a reading game and story generator for my kids, a financial tracking dashboard with Monte Carlo projections, and a coffee recipe generator for my [Fellow Aiden](https://fellowproducts.com/products/aiden-precision-coffee-maker). It really feels like a golden age for personal software. Custom software is also a definite trend I'm seeing for SMBs, though how this plays out in the broader software market remains to be seen. More thoughts on that soon!
