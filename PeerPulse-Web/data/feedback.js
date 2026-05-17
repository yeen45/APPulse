/* ============================================
   PeerPulse - Mock Feedback Data
   ============================================ */

const MOCK_FEEDBACK = [
    // Feedback given by Alex (STU001)
    {
        id: 'FB001',
        fromId: 'STU001',
        toId: 'STU002',
        groupId: 'GRP001',
        teamwork: 5,
        communication: 4,
        responsibility: 4,
        comment: 'Great team player, always helps others.',
        timestamp: '2024-03-10T10:30:00'
    },
    {
        id: 'FB002',
        fromId: 'STU001',
        toId: 'STU003',
        groupId: 'GRP001',
        teamwork: 3,
        communication: 3,
        responsibility: 4,
        comment: 'Could participate more in discussions.',
        timestamp: '2024-03-10T11:00:00'
    },
    {
        id: 'FB003',
        fromId: 'STU001',
        toId: 'STU004',
        groupId: 'GRP002',
        teamwork: 4,
        communication: 5,
        responsibility: 5,
        comment: 'Very responsible and meets all deadlines.',
        timestamp: '2024-03-11T09:00:00'
    },
    {
        id: 'FB004',
        fromId: 'STU001',
        toId: 'STU005',
        groupId: 'GRP002',
        teamwork: 4,
        communication: 4,
        responsibility: 3,
        comment: 'Good communicator but sometimes misses deadlines.',
        timestamp: '2024-03-11T09:30:00'
    },
    {
        id: 'FB005',
        fromId: 'STU001',
        toId: 'STU006',
        groupId: 'GRP003',
        teamwork: 5,
        communication: 5,
        responsibility: 5,
        comment: 'Outstanding contributor to the team.',
        timestamp: '2024-03-12T14:00:00'
    },
    {
        id: 'FB006',
        fromId: 'STU001',
        toId: 'STU007',
        groupId: 'GRP003',
        teamwork: 4,
        communication: 3,
        responsibility: 4,
        comment: 'Solid work but could communicate more.',
        timestamp: '2024-03-12T14:30:00'
    },
    // Feedback received by Alex (STU001)
    {
        id: 'FB007',
        fromId: 'STU002',
        toId: 'STU001',
        groupId: 'GRP001',
        teamwork: 5,
        communication: 4,
        responsibility: 5,
        comment: 'Excellent leader, keeps the team on track.',
        timestamp: '2024-03-10T15:00:00'
    },
    {
        id: 'FB008',
        fromId: 'STU003',
        toId: 'STU001',
        groupId: 'GRP001',
        teamwork: 4,
        communication: 4,
        responsibility: 4,
        comment: 'Very helpful and supportive teammate.',
        timestamp: '2024-03-10T16:00:00'
    },
    {
        id: 'FB009',
        fromId: 'STU004',
        toId: 'STU001',
        groupId: 'GRP002',
        teamwork: 4,
        communication: 3,
        responsibility: 4,
        comment: 'Good at organizing tasks.',
        timestamp: '2024-03-11T12:00:00'
    },
    {
        id: 'FB010',
        fromId: 'STU005',
        toId: 'STU001',
        groupId: 'GRP002',
        teamwork: 3,
        communication: 4,
        responsibility: 4,
        comment: 'Could be more open to different approaches.',
        timestamp: '2024-03-11T13:00:00'
    },
    {
        id: 'FB011',
        fromId: 'STU006',
        toId: 'STU001',
        groupId: 'GRP003',
        teamwork: 4,
        communication: 4,
        responsibility: 5,
        comment: 'Always delivers on time, very dependable.',
        timestamp: '2024-03-12T16:00:00'
    },
    {
        id: 'FB012',
        fromId: 'STU007',
        toId: 'STU001',
        groupId: 'GRP003',
        teamwork: 5,
        communication: 5,
        responsibility: 5,
        comment: 'Best teammate I have worked with.',
        timestamp: '2024-03-12T17:00:00'
    },
    // Additional feedback between other students
    {
        id: 'FB013',
        fromId: 'STU002',
        toId: 'STU003',
        groupId: 'GRP001',
        teamwork: 3,
        communication: 3,
        responsibility: 3,
        comment: 'Needs to be more proactive.',
        timestamp: '2024-03-10T17:00:00'
    },
    {
        id: 'FB014',
        fromId: 'STU003',
        toId: 'STU002',
        groupId: 'GRP001',
        teamwork: 5,
        communication: 5,
        responsibility: 4,
        comment: 'Very knowledgeable and always willing to help.',
        timestamp: '2024-03-10T18:00:00'
    },
    {
        id: 'FB015',
        fromId: 'STU008',
        toId: 'STU001',
        groupId: 'GRP003',
        teamwork: 4,
        communication: 4,
        responsibility: 4,
        comment: 'Great at breaking down complex tasks.',
        timestamp: '2024-03-13T10:00:00'
    }
];
