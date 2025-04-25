export const generateBylaws = async () => {
  // In a real implementation, this would use LLM to generate creative bylaws
  return [
    {
      id: 'bylaw-1',
      text: 'Houses must maintain an aesthetically pleasing appearance at all times.',
      addedOn: 1,
      isAmbiguous: true
    },
    {
      id: 'bylaw-2',
      text: 'Front yards must be kept clean and free of debris.',
      addedOn: 1,
      isAmbiguous: false
    },
    {
      id: 'bylaw-3',
      text: 'Vehicles may not be parked on the street for more than 48 hours.',
      addedOn: 1,
      isAmbiguous: true
    },
    {
      id: 'bylaw-4',
      text: 'Exterior house colors must be approved by the HOA before painting.',
      addedOn: 1,
      isAmbiguous: false
    },
    {
      id: 'bylaw-5',
      text: 'Trees and landscaping should be tasteful and well-maintained.',
      addedOn: 1,
      isAmbiguous: true
    }
  ];
};

