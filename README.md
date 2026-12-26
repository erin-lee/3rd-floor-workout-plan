# 3rd Floor Workout Plan

A four-day workout log. It runs in the browser and saves to localStorage on your device. Use Setup > Backup to export or restore your data.

Add it to your Home Screen to install it. After the first visit it works offline, including the machine photos. While you are logging a workout the screen stays on; turn that off in Setup > Screen.

Swapping an exercise because a machine is busy is for today only by default, and the workout is logged under what you actually did. Choose "Keep for future workouts" to make a swap your default. Each machine card has a Seat & setup box that is remembered, and each exercise has a note. After about 5 weeks of training in a row the app suggests a deload week (change this in Setup).

Audio coach (all four days; Days 1, 3 and 4 also have a spoken intro; the core circuit speaks each exercise, what is next and a 3-2-1 before every change): each exercise has a Coach button. It speaks the setup, the muscles you are working and form tips, counts you in, then paces a set with form cues and encouragement. The voice is recorded (coach/*.mp3, and coach/day3-v1.json for the Day 3 lines), so it plays like a video even with the ringer on silent and works offline. Timed holds like the plank get the spoken tips only. The core circuit plays as one continuous track (coach/warmup-v1.mp3 for the Day 3 core warm-up, coach/conditioning-v1.mp3 for the Day 4 intervals, coach/core-v2.mp3 for the Day 1 core circuit, coach/circuit-v1.mp3 for the long one, or coach/circuit-short-v1.mp3 for the two-round version) that drives the timer, so it keeps going with the phone locked. Choose the speech speed and seconds per rep in Setup > Audio coach.
