/* ============================================
   PeerPulse - Mock Users Data
   ============================================ */

const MOCK_USERS = [
    {
        id: 'STU001',
        name: 'Alex Johnson',
        password: 'password123',
        avatar: 'AJ',
        color: '#6C63FF'
    },
    {
        id: 'STU002',
        name: 'Sarah Chen',
        password: 'password123',
        avatar: 'SC',
        color: '#4ECDC4'
    },
    {
        id: 'STU003',
        name: 'Mike Peters',
        password: 'password123',
        avatar: 'MP',
        color: '#FF6B6B'
    },
    {
        id: 'STU004',
        name: 'Emily Davis',
        password: 'password123',
        avatar: 'ED',
        color: '#F59E0B'
    },
    {
        id: 'STU005',
        name: 'James Wilson',
        password: 'password123',
        avatar: 'JW',
        color: '#10B981'
    },
    {
        id: 'STU006',
        name: 'Lisa Park',
        password: 'password123',
        avatar: 'LP',
        color: '#8B5CF6'
    },
    {
        id: 'STU007',
        name: 'Tom Brown',
        password: 'password123',
        avatar: 'TB',
        color: '#EC4899'
    },
    {
        id: 'STU008',
        name: 'Anna Lee',
        password: 'password123',
        avatar: 'AL',
        color: '#06B6D4'
    }
];

// Current logged-in user (set dynamically after login)
let CURRENT_USER = MOCK_USERS[0]; // default fallback
