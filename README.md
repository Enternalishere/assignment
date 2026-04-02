# MyFinance Dashboard (Internal Build)

Ugh, finally finished this. It took way longer than I thought it would.

## How to run it
I mean, you probably know this but:
1. `npm install`
2. `npm run dev`

## What I changed
- **Color Scheme**: Switched to a light theme. That deep navy was giving me a headache anyway. Used a sage green accent because it feels "financial."
- **Typography**: Used Inter for everything. Monospace was cool but maybe too much.
- **Charts**: Made them less dramatic. No gradients, just plain fills. Also fixed a bug where the responsive container was acting weird (it still overflows a bit on mobile but I'll fix that later).
- **Cards**: Just white boxes with borders. Simple is better, right?
- **Animations**: Added some Framer Motion stuff because the static look was a bit depressing. Cards and table rows now slide in.
- **Toasts**: Built a quick toast notification system. It's not perfect but it tells you when things happen.
- **Quick Add**: Added a floating button for admins because clicking "Add New" at the top of the table was too much work.
- **Surprise Me**: Added a random tip generator in the Insights tab. I found these tips on a finance blog lol.
- **Logic**: I added some console logs to help me debug the filtering. If you see them in the console, just ignore them, I'll remove them before the final PR.

## Stuff I'm still working on
- The Insights cards have slightly different padding because I was copy-pasting code at 2am and forgot to normalize it.
- The CSV export is just a basic implementation.

I'm honestly just proud it works. I chose Context API because Redux is scary and this felt like enough.

*— Built by your favorite tired intern*
