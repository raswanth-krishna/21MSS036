export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    // Handle different date formats
    let date;
    if (dateString.includes('/')) {
      // Handle DD/MM/YY format
      const [day, month, year] = dateString.split('/');
      const fullYear = year.length === 2 ? `20${year}` : year;
      date = new Date(fullYear, month - 1, day);
    } else {
      date = new Date(dateString);
    }
    return date.toLocaleDateString();
  } catch (error) {
    return dateString;
  }
};

export const formatRuntime = (minutes) => {
  if (!minutes) return 'N/A';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  return `${mins}m`;
};
