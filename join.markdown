---
layout: default
title: "Join the Band | Original Rock Project in Austin, TX | Travis Co Sound"
social_title: "Join the Band | Original Rock Project in Austin, TX | Travis Co Sound"
description: "Austin guitarist and songwriter Travis is assembling an original rock band. Seeking a drummer, bassist, second guitarist, keyboardist, and potential lead vocalist."
permalink: /join/
canonical_url: "https://www.traviscosound.com/join/"
og_image: "/assets/images/join-musicians-wanted.png"
extra_css: "/assets/css/join.css"
extra_js: "/assets/js/musician-application.js"
section_nav:
  - label: The Project
    url: "/join/#top"
  - label: The Players
    url: "/join/#players"
  - label: Sample Songs
    url: "/join/#recordings"
  - label: Join
    url: "/join/#application"
---

<header class="join-hero" id="top">
  {% include site-navigation.html %}
  {% include section-navigation.html %}
  <div class="join-hero-inner">
    <div class="join-hero-copy">
      <p class="eyebrow">Original Rock Project <span aria-hidden="true">•</span> Austin, Texas</p>
      <h3>Gritty Blues Rock • Heavy Alternative • Psychedelic Progressive Rock • Cinematic Textures</h3>
      <p class="join-hero-lede">I'm Travis, an Austin guitarist and songwriter. I've been writing songs over the last several years and now it is time to bring them to life. The music is guitar-driven rock that fuses bluesy grit, alternative edge, progressive atmosphere, mixed with a bit of metal. Songs weave through thunderous riffs to haunting, melodic passages, to catchy sing-along hooks.</p>
      <div class="join-hero-body">
        <p>I'm looking for creative musicians who connect with the music and want to bring their own ideas to the songs.</p>
      </div>
      <div class="join-actions">
        <a class="join-button join-button-primary" href="#recordings">Listen to the Music</a>
        <button class="join-button join-button-secondary application-toggle" type="button" aria-controls="musician-application-panel" aria-expanded="false">Join the Project</button>
      </div>
    </div>
    <div class="join-hero-image-wrap">
      <img class="hero-image" src="{{ '/assets/images/travis-guitar.png' | relative_url }}" alt="Travis playing a Les Paul guitar" width="350" height="525">
    </div>
  </div>
</header>

<div class="join-main">
  <section class="join-section join-players" id="players" aria-labelledby="players-heading">
    <div class="join-section-heading">
      <p class="eyebrow">Who I'm Looking For</p>
      <h2 id="players-heading">Musicians Wanted</h2>
    </div>
    <ul>
      <li>Drummer</li>
      <li>Bassist</li>
      <li>Second guitarist</li>
      <li>Keyboardist</li>
      <li>Lead vocalist (open to possibilities)</li>
    </ul>
  </section>

  <section class="join-section join-recordings" id="recordings" aria-labelledby="recordings-heading">
    <div class="join-section-heading">
      <p class="eyebrow">Hear the Music</p>
      <h2 id="recordings-heading">Music Samples</h2>
      <p class="section-intro">These are rough, self-produced samples of a few songs I've written.</p>
    </div>
	<div class="track-grid">
    <article class="track">
			<iframe width="100%" height="166" scrolling="no" frameborder="no" allow="autoplay; encrypted-media" title="SoundCloud audio player" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2391579180&amp;color=%23b85622&amp;auto_play=false&amp;hide_related=true&amp;show_comments=false&amp;show_user=false&amp;show_reposts=false&amp;show_teaser=false&amp;buying=false&amp;sharing=false&amp;download=false&amp;show_artwork=true&amp;show_playcount=false"></iframe>
		</article>
		<article class="track">
			<iframe width="100%" height="166" scrolling="no" frameborder="no" allow="autoplay; encrypted-media" title="SoundCloud audio player" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2391579183&amp;color=%23b85622&amp;auto_play=false&amp;hide_related=true&amp;show_comments=false&amp;show_user=false&amp;show_reposts=false&amp;show_teaser=false&amp;buying=false&amp;sharing=false&amp;download=false&amp;show_artwork=true&amp;show_playcount=false"></iframe>
		</article>
		<article class="track">
			<iframe width="100%" height="166" scrolling="no" frameborder="no" allow="autoplay; encrypted-media" title="SoundCloud audio player" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2391578313&amp;color=%23b85622&amp;auto_play=false&amp;hide_related=true&amp;show_comments=false&amp;show_user=false&amp;show_reposts=false&amp;show_teaser=false&amp;buying=false&amp;sharing=false&amp;download=false&amp;show_artwork=true&amp;show_playcount=false"></iframe>
		</article>
    <article class="track">
			<iframe width="100%" height="166" scrolling="no" frameborder="no" allow="autoplay; encrypted-media" title="SoundCloud audio player" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2391582498&amp;color=%23b85622&amp;auto_play=false&amp;hide_related=true&amp;show_comments=false&amp;show_user=false&amp;show_reposts=false&amp;show_teaser=false&amp;buying=false&amp;sharing=false&amp;download=false&amp;show_artwork=true&amp;show_playcount=false"></iframe>
		</article>
	</div>
  </section>

  <section class="join-section join-application" id="application" aria-labelledby="application-heading">
    <div class="application-copy">
      <p class="eyebrow">Start with a conversation</p>
      <h2 id="application-heading" tabindex="-1">Join the Project</h2>
      <p>Like what you hear? Tell me a little about yourself and what you play.</p>
    </div>
    {% include musician-application.html %}
  </section>
</div>
