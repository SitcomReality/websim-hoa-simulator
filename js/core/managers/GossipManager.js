export const addGossip = (gossipList, newGossip) => {
  return [
    ...gossipList,
    {
      ...newGossip,
      day: newGossip.day,
      time: newGossip.time || getCurrentTimeOfDay(),
    }
  ];
};

const getCurrentTimeOfDay = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Morning';
  if (hour < 17) return 'Afternoon';
  return 'Evening';
};

