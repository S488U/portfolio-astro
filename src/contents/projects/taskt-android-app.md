---
title: "Taskt"
description: "A minimal, offline-first Android task and habit manager built with Expo and React Native."
technologies: ["Expo", "React Native", "NativeWind", "Drizzle ORM", "TypeScript", "Temporal API"]
hosted: Android
tags: ["mobile-app", "android", "offline-first", "college-project"] 
date: 2026-04-14
github: "https://github.com/S488U/Taskt"
live: ""
draft: false
featureOrder: 3
---

## How Taskt evolved

Hey guys, this is the story of how I built Taskt from scratch.

I was thinking about building apps in `React Native`, but managing React Native was so tedious for me.

I planned to use the `Expo` framework for it, but I still didn't know what to build. Also, whenever I came up with a new idea, those ideas were already executed by other devs.

I took a gap from building it because of my semester one studies.

But when all the exams of semester one finished, I got bored and had nothing to do at home. So again, I went to search for ideas for the app.

Then at that time, my sister came from the hostel and said she needed a dedicated app to manage her assignments, studies, paperwork, and things, because she was forgetting things the next day. I said okay, I'll build an application.

But she didn't know what I planned. I planned to build a web interface using `Next.js`. But when I thought about having to maintain authentication, a database, and all that, it would make the web application too large of a project.

Then I thought, why don't I build the application in the Expo framework? Then I thought it's a simple Todo application.

But when I tried to build using the Expo framework, writing CSS styling as JavaScript objects was the hard way for me because I am too used to `Tailwind CSS`.

I searched online for a library that works like Tailwind, and then I got to hear about `NativeWind`, which was in v5 preview.

It was my first time using `Expo`, and integrating a styling library made me sweat a lot. But finally, I did it.

I built a stack of `FlatList` elements on the screen and some components to support the completed or not status.

Then I remembered the UI was very shitty :(

I started using Figma and explored many inspirations. But none of the applications came with my ease-of-use simplicity.

I used Google's tool named Google Stitch, which was an AI tool that builds user interfaces for us. I tried it and built some interfaces.

Then I remembered my application is not a simple Todo application, it is way beyond it. I renamed the application and reimagined it as a:

> Task-saving application that works locally with no internet and no task lock-down like other todo apps that require internet connections. And there are no sign-ups or logins. Download and use it instantly.

![Home Screen](../../assets/taskt/home-screen.jpg)

## The real development of Taskt

I started creating components and wiring them up. Styling got easier and familiar, but the drawback was that it used `Tailwind` v3 for `Nativewind` v4, and icon components were not plug-and-play—they required some extra code. Nativewind v5 is entirely different, but for the sake of stability, I moved forward.

Integrated `AsyncStorage` and a community-maintained `DateTimePicker` library. Now things started to look good. But the DateTimePicker looked very old for a Material UI Android phone.

I started looking for other DateTimePicker libraries online. But I didn't like a single one.

I again went with Google Stitch to create a new DateTimePicker, and Stitch built the UI for it.

I started working on the development of it. And I planned before starting work on the custom DateTimePicker that it wouldn't be tightly coupled to the application, so in the future I can use it in other applications too.

Then, while building the Date picker, I ran into problems. JavaScript isn't that reliable with Date and Time, so I used the `Temporal API`. I rewrote my other task-saving utils with Temporal and built the Date and Time Picker with it.

Now it's modern and new. But I ran into issues that made the application render each month very slow when navigating months in the Date picker. I found the issue with Temporal: it gives a String and converts it to an integer for each month. So if a month has 31 days, it needs to render 31 day strings to integers. It made the application slow. I solved it, made it faster, and used the `React Memo` hook.

![Custom DatePicker](../../assets/taskt/date-picker.jpg)
![Custom TimeWheel](../../assets/taskt/time-wheel.jpg)

Now everything looks good, though it took a lot of months to build because I wasn't that active due to side projects and my portfolio website. Then my 3rd semester came up with a new task: a minor project needed to be submitted in the 3rd semester. I hated the idea of working on a new idea or a web app, so I made a proposal and submitted my Taskt app idea. When submitting the proposal, I needed a name for the project. I was thinking, why don't I name it "Taskt", which expands to "Task on Time"? I stuck with that name, submitted the proposal, and it got accepted.

I continued working on my project. My guide asked for some changes on the UI, and I argued why it was necessary, but he was fully against the greeter being larger. So instead of purging or removing my styles completely, I made a settings screen, built a toggle component, and added it to the settings. That way it stays larger and becomes compact based on the user's preference.


![Default Greeter](../../assets/taskt/default-greeter.jpg)
![Compact Greeter](../../assets/taskt/compact-greeter.jpg)


I made the changes and he is happy now. But I was figuring out how to integrate a reminder that notifies when it's time to do the task.

I explored `expo notifications` and `Alarm Manager`, but Alarm Manager is not that great for me.

I moved ahead with `expo-notifications` and integrated it. When I tested the app to fire the task while it was in recent apps, it fired and I was happy. But it wasn't persistent—many OEMs kill the application to save battery. I used Android's Battery Intent to keep it persistent.

Now my application works even if the phone restarts or is cleared from the recent apps list.

### Current features as MVP

1. Task Creation & Deletion.
2. Custom `DateTimePicker`.
3. Persistent local notifications.

![One Time Task Creation](../../assets/taskt/create-onetime-task.jpg)
![Recurring Task Creation](../../assets/taskt/create-recurring-task.jpg)

## Constraints I solved in Taskt

Now Taskt did not have a filter system. Using `AsyncStorage` and parsing all tasks from an array is like lifting a ton of weight by hand—it would make the app slow.

I started using `expo-sqlite` via `Drizzle ORM`, since Drizzle has first-class support for Expo SQLite storage.

So it made things a little easier, and I moved completely to `SQLite` storage.

Also, filtering data became a lot easier. It does not need to load all the data into the app—it only fetches what is actually needed.

## Final polish

As the date neared for the project submission, I needed my app to look like a real Android app.

- Integrated Bottom Tab-based navigation on top of Stack Navigation. I chose the Material UI tab style to look consistent across Android UI.
- Added a separate calendar-based view where users can see tasks as dots on the calendar using `Drizzle ORM`, and navigate the calendar and scheduled tasks.
- Reimagined the Settings screen.
- Added haptic feedback on user interactions, an export tasks option, a toggle to show or hide daily progress results, and an option to remove calendar dots for repeated tasks.
- Added a separate section to clear all tasks instantly.
- Built a custom dialog instead of relying on Android's old UI dialogs.
- Created Bottom Sheets to show the privacy policy and terms & conditions.
- Created a new screen to show About App.

![Calendar Based View](../../assets/taskt/calendar-dots-view.jpg)
![Settings Screen](../../assets/taskt/settings-screen.jpg)

![Custom Dialog Screen](../../assets/taskt/custom-dialogs.jpg)
![About Screen](../../assets/taskt/about-screen.jpg)

For the final polish, I used Antigravity to speed things up. But it's not vibecoded—I reviewed every line it wrote and made my own changes on top of it.

So right now there are still some issues with rendering and all because of how I wrote the code. I'll optimize that in the coming weeks and release it on GitHub.

If you find my project useful, try it out—it's on GitHub: [https://github.com/S488U/Taskt](https://github.com/S488U/Taskt)

Also, if you like my project, star it on GitHub and let's optimize it together.
