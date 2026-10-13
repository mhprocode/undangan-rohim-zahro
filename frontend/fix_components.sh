sed -i 's/const { guestName } = useGuest()/const guestName = useGuest().guestName/' src/components/WishesSection.vue
sed -i 's/const { guestName } = useGuest()/const guestName = useGuest().guestName/' src/components/CoverPage.vue
sed -i 's/const { isPlaying, toggleMusic } = useMusic()/const music = useMusic()\nconst isPlaying = music.isPlaying\nconst toggleMusic = music.toggleMusic/' src/components/MusicButton.vue
sed -i "s/const { days, hours, minutes, seconds, isFinished } = useCountdown('2026-10-18T08:00:00')/const countdown = useCountdown('2026-10-18T08:00:00')\nconst days = countdown.days\nconst hours = countdown.hours\nconst minutes = countdown.minutes\nconst seconds = countdown.seconds\nconst isFinished = countdown.isFinished/" src/components/EventSection.vue
