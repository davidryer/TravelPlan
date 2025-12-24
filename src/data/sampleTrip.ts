import type { Trip } from '../types';

export const sampleTrip: Trip = {
  id: 'trip_japan_2026',
  name: 'Japan Winter Trip',
  startDate: '2026-02-02',
  endDate: '2026-02-12',
  timeZone: 'Asia/Tokyo',
  notes: 'Sample data (replace with your real itinerary).',
  days: [
    {
      id: 'day_2026-02-02',
      date: '2026-02-02',
      label: 'Tokyo 1',
      city: 'Tokyo',
      segments: [
        {
          id: 'seg_tokyo_lodging_1',
          type: 'lodging',
          title: 'Hotel Sunroute Plaza Shinjuku',
          subtitle: 'Check-in after 15:00',
          location: 'Shinjuku, Tokyo',
          links: [{ label: 'Booking', url: 'https://example.com' }],
        },
        {
          id: 'seg_tokyo_activity_1',
          type: 'activity',
          time: '18:30',
          title: 'Evening walk: Omoide Yokocho → Golden Gai',
          notes: 'Keep it light; jet lag buffer.',
        },
        {
          id: 'seg_tokyo_meal_1',
          type: 'meal',
          time: '20:00',
          title: 'Ramen (backup: konbini)',
          location: 'Shinjuku',
        },
      ],
    },
    {
      id: 'day_2026-02-03',
      date: '2026-02-03',
      label: 'Tokyo 2',
      city: 'Tokyo',
      segments: [
        {
          id: 'seg_tokyo_activity_2',
          type: 'activity',
          time: '09:30',
          title: 'Meiji Jingu + Yoyogi Park',
          location: 'Harajuku',
        },
        {
          id: 'seg_tokyo_meal_2',
          type: 'meal',
          time: '12:30',
          title: 'Lunch in Omotesando',
        },
        {
          id: 'seg_tokyo_note_1',
          type: 'note',
          title: 'Notes',
          notes: 'If rainy: swap with museums.',
        },
      ],
    },
    {
      id: 'day_2026-02-04',
      date: '2026-02-04',
      label: 'Kyoto 1',
      city: 'Kyoto',
      segments: [
        {
          id: 'seg_transit_1',
          type: 'transit',
          time: '08:00',
          title: 'Shinkansen: Tokyo → Kyoto',
          subtitle: 'Nozomi (seat reservations recommended)',
          notes: 'Arrive ~10:15. Drop bags at hotel.',
        },
        {
          id: 'seg_kyoto_lodging_1',
          type: 'lodging',
          title: 'The Royal Park Hotel Kyoto Sanjo',
          subtitle: 'Check-in after 15:00',
          location: 'Sanjo, Kyoto',
        },
        {
          id: 'seg_kyoto_activity_1',
          type: 'activity',
          time: '16:00',
          title: 'Gion stroll + Yasaka Shrine',
        },
      ],
    },
    {
      id: 'day_2026-02-05',
      date: '2026-02-05',
      label: 'Kyoto 2',
      city: 'Kyoto',
      segments: [
        {
          id: 'seg_kyoto_activity_2',
          type: 'activity',
          time: '07:30',
          title: 'Fushimi Inari (early)',
          notes: 'Bring layers; sunrise is cold.',
        },
        {
          id: 'seg_kyoto_meal_1',
          type: 'meal',
          time: '12:00',
          title: 'Udon near Nishiki Market',
        },
        {
          id: 'seg_kyoto_activity_3',
          type: 'activity',
          time: '15:30',
          title: 'Kiyomizu-dera',
        },
      ],
    },
    {
      id: 'day_2026-02-06',
      date: '2026-02-06',
      label: 'Nara Day Trip',
      city: 'Kyoto',
      segments: [
        {
          id: 'seg_transit_2',
          type: 'transit',
          time: '09:00',
          title: 'Train: Kyoto → Nara',
        },
        {
          id: 'seg_nara_activity_1',
          type: 'activity',
          time: '10:00',
          title: 'Todai-ji + Nara Park',
        },
        {
          id: 'seg_nara_note_1',
          type: 'note',
          title: 'Note',
          notes: 'Deer can bite. Keep snacks secured.',
        },
      ],
    },
    {
      id: 'day_2026-02-07',
      date: '2026-02-07',
      label: 'Osaka 1',
      city: 'Osaka',
      segments: [
        {
          id: 'seg_transit_3',
          type: 'transit',
          time: '10:30',
          title: 'Train: Kyoto → Osaka',
        },
        {
          id: 'seg_osaka_lodging_1',
          type: 'lodging',
          title: 'Hotel Monterey Grasmere Osaka',
          location: 'Namba, Osaka',
        },
        {
          id: 'seg_osaka_meal_1',
          type: 'meal',
          time: '19:00',
          title: 'Dotonbori street food',
        },
      ],
    },
    {
      id: 'day_2026-02-08',
      date: '2026-02-08',
      label: 'Osaka 2',
      city: 'Osaka',
      segments: [
        {
          id: 'seg_osaka_activity_1',
          type: 'activity',
          time: '10:00',
          title: 'Osaka Castle',
        },
        {
          id: 'seg_osaka_activity_2',
          type: 'activity',
          time: '14:30',
          title: 'Umeda Sky Building',
        },
      ],
    },
    {
      id: 'day_2026-02-09',
      date: '2026-02-09',
      label: 'Tokyo Return',
      city: 'Tokyo',
      segments: [
        {
          id: 'seg_transit_4',
          type: 'transit',
          time: '09:00',
          title: 'Shinkansen: Osaka → Tokyo',
        },
        {
          id: 'seg_tokyo_lodging_2',
          type: 'lodging',
          title: 'Hotel (backup placeholder)',
          subtitle: 'Decide neighborhood',
        },
        {
          id: 'seg_tokyo_note_2',
          type: 'note',
          title: 'Reminder',
          notes: 'Laundry + repack evening.',
        },
      ],
    },
    {
      id: 'day_2026-02-10',
      date: '2026-02-10',
      label: 'Tokyo 3',
      city: 'Tokyo',
      segments: [
        {
          id: 'seg_tokyo_activity_3',
          type: 'activity',
          time: '11:00',
          title: 'Asakusa + Senso-ji',
        },
        {
          id: 'seg_tokyo_meal_3',
          type: 'meal',
          time: '13:00',
          title: 'Tempura (reservation optional)',
        },
      ],
    },
    {
      id: 'day_2026-02-11',
      date: '2026-02-11',
      label: 'Tokyo 4',
      city: 'Tokyo',
      segments: [
        {
          id: 'seg_tokyo_activity_4',
          type: 'activity',
          time: '10:00',
          title: 'Tsukiji outer market',
        },
        {
          id: 'seg_tokyo_activity_5',
          type: 'activity',
          time: '15:00',
          title: 'Ginza walk',
        },
      ],
    },
    {
      id: 'day_2026-02-12',
      date: '2026-02-12',
      label: 'Depart',
      city: 'Tokyo',
      segments: [
        {
          id: 'seg_transit_5',
          type: 'transit',
          time: '08:00',
          title: 'Airport transfer',
        },
        {
          id: 'seg_note_exit',
          type: 'note',
          title: 'Checklist',
          notes: 'Passport • Wallet • Phone • Charger • Suica',
        },
      ],
    },
  ],
};

