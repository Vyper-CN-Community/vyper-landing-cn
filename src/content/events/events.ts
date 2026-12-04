export const scuBlockchainClubName = '四川大学网安协会 区块链club'

const scuLocation = {
  name: '四川大学江安校区',
  address: '成都市双流区西航港街道川大路二段 2 号',
  coordinates: { latitude: 30.56024, longitude: 103.99889 },
  amapUrl: 'https://ditu.amap.com/place/B0FFF4NFLF',
  venueNote: '拟在校内多功能厅或报告厅举办，具体厅址待确认。',
}

const sessions = [
  { date: '2026-12-19', dateLabel: '12月19日（周六）', school: '川大', location: scuLocation },
  {
    date: '2026-12-20',
    dateLabel: '12月20日（周日）',
    school: '成信大',
    location: {
      name: '成都信息工程大学航空港校区',
      address: '成都市双流区西南航空港经济开发区学府路一段 24 号',
      coordinates: { latitude: 30.58431, longitude: 103.98628 },
      amapUrl: 'https://ditu.amap.com/place/B001C0650L',
      venueNote: '活动校区及具体场地以活动通知为准。',
    },
  },
]

export const scuMiniHackathon = {
  id: 'scu-mini-hackathon',
  href: '/events/scu-mini-hackathon',
  dateLabel: sessions.map(session => `${session.dateLabel}${session.school}`).join(' · '),
  title: '校园 Mini 黑客松',
  organizer: `Vyper × ${scuBlockchainClubName}`,
  location: scuLocation,
  sessions,
  format: '线下半天',
  description:
    '线上黑客松的校园预热专场。参与者将在现场学习编写和部署 Vyper 智能合约、组建参赛队伍，并通过 Demo 展示开发成果。',
}

export const events = [scuMiniHackathon]
