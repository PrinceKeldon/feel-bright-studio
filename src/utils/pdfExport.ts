
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportActivityCardToPDF = async (activityTitle: string, elementId: string) => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Activity card element not found');
    }

    // Hide any buttons or interactive elements during export
    const exportButtons = element.querySelectorAll('[data-export-hide]');
    exportButtons.forEach(btn => {
      (btn as HTMLElement).style.display = 'none';
    });

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff'
    });

    // Restore hidden elements
    exportButtons.forEach(btn => {
      (btn as HTMLElement).style.display = '';
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 190;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
    pdf.save(`${activityTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_activity.pdf`);
  } catch (error) {
    console.error('Error exporting PDF:', error);
    throw new Error('Failed to export activity card as PDF');
  }
};

export const exportAnalyticsReportToPDF = async (childName: string, analytics: any) => {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 20;

  // Title
  pdf.setFontSize(20);
  pdf.text(`${childName}'s Activity Report`, margin, 30);

  // Date range
  pdf.setFontSize(12);
  pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, margin, 45);

  let yPosition = 60;

  // Summary statistics
  pdf.setFontSize(14);
  pdf.text('Summary', margin, yPosition);
  yPosition += 15;

  pdf.setFontSize(10);
  pdf.text(`Total Mood Logs: ${analytics.totalMoodLogs}`, margin, yPosition);
  yPosition += 10;
  pdf.text(`Total Activities Completed: ${analytics.totalActivitiesCompleted}`, margin, yPosition);
  yPosition += 10;
  pdf.text(`Total Favorites: ${analytics.totalFavorites}`, margin, yPosition);
  yPosition += 20;

  // Mood trends
  if (analytics.moodTrends && analytics.moodTrends.length > 0) {
    pdf.setFontSize(14);
    pdf.text('Most Common Moods', margin, yPosition);
    yPosition += 15;

    pdf.setFontSize(10);
    analytics.moodTrends.slice(0, 5).forEach((trend: any) => {
      pdf.text(`${trend.mood}: ${trend.count} times`, margin, yPosition);
      yPosition += 8;
    });
    yPosition += 10;
  }

  // Activity trends
  if (analytics.activityTrends && analytics.activityTrends.length > 0) {
    pdf.setFontSize(14);
    pdf.text('Favorite Activities', margin, yPosition);
    yPosition += 15;

    pdf.setFontSize(10);
    analytics.activityTrends.slice(0, 5).forEach((trend: any) => {
      pdf.text(`${trend.activity_title}: ${trend.count} times`, margin, yPosition);
      yPosition += 8;
    });
  }

  pdf.save(`${childName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_report.pdf`);
};
