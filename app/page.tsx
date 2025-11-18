'use client';

import { useState } from 'react';
import { Calendar, Linkedin, Instagram, Copy, Check } from 'lucide-react';

type Platform = 'LinkedIn' | 'Instagram';

interface Post {
  day: string;
  date: string;
  platform: Platform;
  content: string;
  hashtags: string[];
  bestTime: string;
}

const contentCalendar: Post[] = [
  {
    day: 'Monday',
    date: 'Jan 20',
    platform: 'LinkedIn',
    content: `🎤 Just wrapped up shooting TechSummit 2024 and I'm still buzzing from the energy!

Over 3 days, I captured 2,500+ images of innovative founders, breakthrough product demos, and those authentic networking moments that make conferences special.

Biggest takeaway? The most powerful shots aren't always the staged keynotes—they're the candid conversations in the hallway where real partnerships are born.

Swipe to see some behind-the-scenes from the event ➡️

What's your favorite type of event photography—candid or posed?`,
    hashtags: ['#EventPhotography', '#TechConference', '#ProfessionalPhotographer', '#CorporateEvents', '#BehindTheScenes'],
    bestTime: '9:00 AM'
  },
  {
    day: 'Monday',
    date: 'Jan 20',
    platform: 'Instagram',
    content: `Behind the lens at TechSummit 2024 📸✨

3 days. 2,500 shots. Countless inspiring moments captured.

There's something magical about documenting innovation as it happens. From keynote speakers sharing their vision to founders celebrating their product launches—every frame tells a story.

This is why I do what I do. 🎯`,
    hashtags: ['#EventPhotography', '#TechConference', '#BehindTheLens', '#PhotographerLife', '#ConferencePhotography', '#TechEvents', '#ProfessionalPhotography', '#EventPhotographer'],
    bestTime: '7:00 PM'
  },
  {
    day: 'Tuesday',
    date: 'Jan 21',
    platform: 'LinkedIn',
    content: `📊 Event Photography Insight: The Golden Hour Nobody Talks About

After shooting 50+ conferences, I've discovered that the most engagement-worthy photos happen during the 30 minutes before doors open.

Why? The setup shots tell a compelling story:
• Empty auditorium with perfect lighting
• Tech setup and staging (great for sponsors)
• Anticipation and preparation
• Clean, uncluttered venue shots

At TechSummit 2024, these pre-event shots generated 40% more social engagement for the organizers than standard crowd photos.

Event planners: Are you leveraging your venue during golden hour? Let's talk about maximizing your event photography ROI.`,
    hashtags: ['#EventPlanning', '#PhotographyTips', '#CorporateEvents', '#MarketingStrategy', '#EventProfs'],
    bestTime: '11:00 AM'
  },
  {
    day: 'Wednesday',
    date: 'Jan 22',
    platform: 'Instagram',
    content: `POV: You're about to photograph 1,200 attendees 🎯

The calm before the TechSummit storm. This empty auditorium will be packed in 45 minutes.

My pre-event checklist:
✓ 3 camera bodies ready
✓ Backup batteries charged
✓ Memory cards cleared
✓ Shot list reviewed
✓ Coffee consumed ☕

The preparation you don't see makes the magic you do. 📸`,
    hashtags: ['#PhotographerLife', '#EventPhotography', '#BehindTheScenes', '#TechEvents', '#ProfessionalPhotographer', '#WorkMode', '#ConferencePhotography', '#PhotographyBusiness'],
    bestTime: '6:30 PM'
  },
  {
    day: 'Thursday',
    date: 'Jan 23',
    platform: 'LinkedIn',
    content: `The shot that almost didn't happen 📸

During TechSummit's Day 2, I noticed two founders who'd just closed a major partnership deal. They were celebrating in the hallway between sessions—pure, unscripted joy.

I had 3 seconds to decide: stick to my shot list or capture the moment?

I chose the moment. That photo became the event's most-shared image and was featured in TechCrunch's coverage.

Lesson learned: The best event photography balances planning with spontaneity. Your shot list is a guide, not a prison.

Fellow photographers: What's your approach when an unexpected moment interrupts your plan?`,
    hashtags: ['#PhotographyBusiness', '#EventPhotography', '#ProfessionalPhotographer', '#BusinessLessons', '#CreativeWork'],
    bestTime: '10:00 AM'
  },
  {
    day: 'Friday',
    date: 'Jan 24',
    platform: 'Instagram',
    content: `When the lighting is *chef's kiss* perfect 💡✨

That moment at TechSummit when the stage lights, presentation slides, and natural window light all aligned perfectly.

These are the frames that remind me why I invested in quality gear. No amount of editing can recreate perfect in-camera exposure.

Technical details for fellow photographers:
📷 Shot at f/2.8, ISO 800, 1/200s
🎯 85mm lens for compression
💡 Balanced ambient + stage lighting`,
    hashtags: ['#PhotographyTechnique', '#EventPhotography', '#LightingGoals', '#PhotographerLife', '#TechEvents', '#ProfessionalPhotography', '#CameraSettings', '#PhotographyTips'],
    bestTime: '8:00 PM'
  },
  {
    day: 'Saturday',
    date: 'Jan 25',
    platform: 'LinkedIn',
    content: `Weekend reflection: What makes event photography worth it? 🤔

After spending 30+ hours on my feet at TechSummit 2024, editing through 2,500 images, and delivering the final gallery—I got this message from the event organizer:

"Your photos captured the energy we worked months to create. Thank you for telling our story."

THAT'S why we do this work.

Event photography isn't just about technical skill (though that matters). It's about understanding your client's vision, anticipating moments, and delivering images that extend the event's impact long after attendees leave.

To my fellow event professionals: Your work matters. The late nights, sore feet, and meticulous planning—it all shows in the final product.

What's a client message that reminded you why you love your work?`,
    hashtags: ['#EventPhotography', '#ClientSuccess', '#PhotographyBusiness', '#ProfessionalPhotographer', '#WeekendReflection'],
    bestTime: '9:30 AM'
  },
  {
    day: 'Saturday',
    date: 'Jan 25',
    platform: 'Instagram',
    content: `Saturday mood: Editing through 2,500 TechSummit photos with coffee the size of my head ☕📸

The event was 3 days. The editing takes a week.

But seeing all these moments come to life? Worth every hour.

Swipe to see some favorites that made the final cut ➡️

Drop a 📸 if you're working this weekend too!`,
    hashtags: ['#EditingDay', '#PhotographerLife', '#BehindTheScenes', '#EventPhotography', '#WorkingWeekend', '#PhotographyBusiness', '#EditingWorkflow', '#ContentCreator'],
    bestTime: '11:00 AM'
  },
  {
    day: 'Sunday',
    date: 'Jan 26',
    platform: 'Instagram',
    content: `Sunday reset 🌿

After a week of intense editing, taking time to recharge before the next event.

The creative life isn't just about the hustle—it's about knowing when to rest so you can show up fully for your next project.

What's your Sunday ritual?`,
    hashtags: ['#SundayVibes', '#PhotographerLife', '#CreativeLife', '#SelfCare', '#WorkLifeBalance', '#ContentCreator', '#RestAndRecharge', '#SundayReset'],
    bestTime: '5:00 PM'
  }
];

export default function Home() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = async (content: string, hashtags: string[], index: number) => {
    const fullText = `${content}\n\n${hashtags.join(' ')}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calendar className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">Content Calendar</h1>
          </div>
          <p className="text-xl text-gray-600 mb-2">TechSummit 2024 Event Coverage</p>
          <p className="text-gray-500">One-week content strategy for LinkedIn & Instagram</p>
        </div>

        {/* Calendar Grid */}
        <div className="space-y-6">
          {Array.from(new Set(contentCalendar.map(post => post.day))).map((day) => {
            const dayPosts = contentCalendar.filter(post => post.day === day);
            const dateInfo = dayPosts[0];

            return (
              <div key={day} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                {/* Day Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-white">{day}</h2>
                      <p className="text-blue-100">{dateInfo.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-blue-100">{dayPosts.length} post{dayPosts.length > 1 ? 's' : ''}</p>
                    </div>
                  </div>
                </div>

                {/* Posts */}
                <div className="divide-y divide-gray-200">
                  {dayPosts.map((post, index) => {
                    const globalIndex = contentCalendar.indexOf(post);
                    const isCopied = copiedIndex === globalIndex;

                    return (
                      <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                        {/* Platform & Time */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            {post.platform === 'LinkedIn' ? (
                              <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 rounded-full">
                                <Linkedin className="w-4 h-4 text-blue-600" />
                                <span className="text-sm font-semibold text-blue-700">LinkedIn</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 px-3 py-1.5 bg-pink-100 rounded-full">
                                <Instagram className="w-4 h-4 text-pink-600" />
                                <span className="text-sm font-semibold text-pink-700">Instagram</span>
                              </div>
                            )}
                          </div>
                          <div className="text-sm text-gray-500">
                            ⏰ Best time: <span className="font-semibold text-gray-700">{post.bestTime}</span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="mb-4">
                          <p className="text-gray-800 whitespace-pre-line leading-relaxed">{post.content}</p>
                        </div>

                        {/* Hashtags */}
                        <div className="mb-4">
                          <div className="flex flex-wrap gap-2">
                            {post.hashtags.map((tag, tagIndex) => (
                              <span
                                key={tagIndex}
                                className="text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Copy Button */}
                        <div className="flex justify-end">
                          <button
                            onClick={() => copyToClipboard(post.content, post.hashtags, globalIndex)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                              isCopied
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-4 h-4" />
                                <span>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" />
                                <span>Copy Post</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>📸 Content calendar based on TechSummit 2024 event coverage</p>
          <p className="mt-2">Posts scheduled for optimal engagement times</p>
        </div>
      </div>
    </div>
  );
}
