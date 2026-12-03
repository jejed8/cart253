# Creative Computation 1 - Course Journal

## September 14, 2026

This is not my first time working with markdown but I do like it a lot. It's as simple as it gets really. It allows you to make a clear and neat web page or document, which is something I like about it. Unlike html, where you have to be careful with the formating and the indentation, also making sure that your html tags are all closed correctly. Markdown syntax is much more easier, and also has compatibility with many html elements which is a plus. Aside from markdown being awesome, it was mentioned in the first class that we are going to learn how to code using java script which is both nice and not nice. What's nice about this is that I will get to practice codding with JS more often and that will allow me to become better. What's not really nice about it is that, although I do have some experience, I'm not very confident on my own and often find myself with errors throughout my code.

Also, here's a picture of my dog

![dog](/assets/images/journal-1.JPG)


## September 22, 2026

This was a fun project, where we had to create 3 small prototypes using p5.js and got to explore different ways of coming up with something. I had the most fun with my Rainbow Hearts prototype where I got to do something fun using loops even tho it was a bit of a challenge at first. It has been a while since I coded a loop using java script and I had forgotten a little. But thankfully, my father helped me remind myself of the logic of a loop and it was pretty easy from this point onward.

## October 21, 2026

It's been one month since my last entry... yikes. Ever since I got sick a few weeks ago, my work/life/school balance has been pretty bad. It's pretty noticeable just by looking at the current state of my organization. But, in more positive news, I'm starting to find my flow back ...finally. Anyway, I had fun doing these prototypes and I noticed that I'm kind of relearning javascript throughout these little exercises. It's a fun way to contextualize code instead of just doing boring functions and making boring forms over and over again like I used to do.


## October 27, 2026

Almost Halloween! Not sure if my plans are still holding up this year but my friend wanted to do a matching costume; Sharkboy and Lavagirl. I guess we will see! I've noticed I've been ahead of the learning materials with one of my prototypes, haha. To fix-wiring, I'm using loops and arrays. Well, technically, I did watch the arrays learning material while I was working on this one. I was originally planning to make a third prototype for arrays, but my idea seemed a little complicated and I was running out of time. It was supposed to be a mini game with a flower and a randomly generated number of petals. The user could click on the petals to make them fall. The concept was to recreate "He loves me, he loves me not." Well, maybe I can re-purpose this idea in the coming weeks!


## November 3, 2026

I finally made 3 prototypes on time. I would say the hardest one to realize was probably the flower of love one. At first, I wanted to make it for the previous week but it honestly works best for the arrays prototypes, since I'm using an array. I think the hardest part was definitely figuring out the whole mousePressed function. Not the function itself but rather the things that had to do with the petals falling. I had to troubleshoot using Chat and also one of my friends that is very good at coding; they helped me quite a bit. Also the positioning of the petals bugged me a little at first. But I’m happy with the final result. The Rainy Day prototype was definitely the easiest of all 3. I also have to admit I did not do much compared to the other two but I wanted to do something quick, since I knew I had to rework my next prototype "Fix Wiring" into making an improved version. I originally wanted to add an Easter egg to this one, where when you press and hold the mouse, the droplets go rainbow, and "Rain on Me" starts playing. Finally for the newly and improved fix the wiring, I was dreading a little bit reworking the code because I had a hard time with the first iteration. But, by starting anew, rethinking the logic of the code and with a little help, I was able to come up with something good. There were still some things that I had to lookup and find, for example; I had no clue that "filter()" was a thing, and I used it to separate my array into 2 according to the "side" property and shuffled the order of each independently after. It's things like that that I find difficult; knowing what to do and that it has to be possible but not knowing how or what. Same thing with JavaScript operators: there are some that I just forget about and others that look similar and forget what they do.


## December 2, 2026 - Final Prototype: Reflective Journal

So, I realized I forgot about having to do the reflective journal for the final prototype, but considering the fact that I made most of it pretty much last minute, it wouldn't have changed much, haha.

I started by structuring my idea, knowing that I wanted to incorporate my Fix the Wiring prototype and include a graphic novel portion. Then, I thought about having a few tasks/minigames inspired by Among Us and connecting them through a little scenario/story.

I was thinking about how to achieve this and realized that it would result in having a script file with hundreds of lines of code. I didn't want this to be the case because it would make navigating through the code very difficult, especially when trying to find or modify something specific. So, instead, I opted for separate script files. I started by trying to import my other scripts into the main one using export/import statements for functions and chunks of code because I remembered doing it in the past. However, after a while, I found out that simply having traditional script files properly linked in the HTML file allows them to share things like functions and global variables. It's almost like it allows for communication between the scripts. So, instead, I opted for using a switch-case statement to manage the different states (levels, minigames, narrative sequences, etc.) of the game and draw the appropriate content depending on the current state.

For the wiring minigame, I pretty much repurposed my original prototype to include only a few levels instead of having it go on indefinitely. For the second minigame, I thought of creating a game where you need to connect pipes by rotating tiles, but later on, I found it to be beyond my current skill set. I wasn't sure how to program a "correct" path into a grid of squares, let alone make sure each square contained the proper pipe to allow for a connection. Even checking whether the pipes were connected sounded complicated, but I'm pretty sure I could at least think of a way to achieve that. Maybe it could work by checking the rotation angles of the tiles and whether their openings align with those of neighboring tiles, but I'm not sure.

So, I moved on to thinking about different minigames that would also be suitable for maintenance tasks. I thought about having a numpad where the player would have to enter a specific combination, and I also considered making a quick maze. I sketched a few ideas to try to come up with other concepts as well. I ended up working on a game where you have to stop a moving indicator within a specific zone on a gauge, as well as a simple sorting game. I wanted the other two minigames to be relatively easy to code. I had a harder time with the sorting game than I initially anticipated. Thinking of a way to move the objects around gave me a bit of a headache. I had never really experimented with dragging objects around in my past prototypes, so it was a first for me.

In the end, I'm proud of what I managed to achieve, but I still have to design the assets for pretty much everything. I'm planning on using Procreate on my iPad to draw them, although when I was exploring everyone's prototypes after the presentations in class, Justine showed me how she made hers using a pixel art program. I'm tempted to try that, but I think I should stick to what I know. I'm also hoping I wasn't too ambitious when I made the decision to draw all of my assets. I guess we will see.

<![sketches](/assets/images/sketches.JPG)>