export const demoProduct = {
  id: 'prod_01',
  name: 'Solar-Powered Laptop',
  imageUrl: '/solarlaptop.webp',
  // modelUrl: '/models/solar-laptop.glb',
  previewImage: '/solarlaptop.webp',
  hotspots: [
    {
      id: 'lid',
      name: 'Solar Lid',
      position: { top: '14%', left: '42%' },
      // position3D: { x: 0.12, y: 0.3, z: -0.02 },
      // meshName: 'SolarLid_Mesh',
      idealTalkingPoints: [
        '20 hours battery life (with solar recharge)',
        'Fast-charge (45 min 0→80%)',
        'IP67 rated durability'
      ]
    },
    {
      id: 'body',
      name: 'Recycled Body',
      position: { top: '62%', left: '28%' },
      // position3D: { x: -0.1, y: -0.2, z: 0.05 },
      // meshName: 'Body_Mesh',
      idealTalkingPoints: [
        'Made from 100% ocean plastic',
        'Lightweight (1.15 kg)',
        'Carbon footprint -40%'
      ]
    }
  ]
};
