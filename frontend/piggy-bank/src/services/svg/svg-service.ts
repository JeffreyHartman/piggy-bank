import { SVG, Svg } from '@svgdotjs/svg.js';

export class SvgService {
  private logMessages: string[] = [];

  private log(message: string) {
    console.log(message);
    this.logMessages.push(message);
    // Keep only the last 10 messages
    if (this.logMessages.length > 10) {
      this.logMessages.shift();
    }
  }

  // Helper function to extract SVG content
  async fetchSvgContent(url: string) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(
          `Failed to fetch ${url}: ${response.status} ${response.statusText}`
        );
      }
      const text = await response.text();
      return text;
    } catch (error) {
      this.log(`Error fetching SVG: ${error}`);
      throw error;
    }
  }

  initializeSvgDrawing(container: HTMLDivElement, currentViewBox: string): Svg {
    if (!container) throw new Error('Container element is required');

    try {
      const drawing = SVG().addTo(container).size('100%', '100%');

      // Set the initial viewBox
      drawing.viewbox(currentViewBox);

      // Create a nested group that will contain all content
      // This allows us to clear the content without affecting the main SVG
      drawing.group().id('main-container');

      this.log('Initialized SVG drawing with stable container');
      return drawing;
    } catch (error) {
      this.log(`Error initializing SVG drawing: ${error}`);
      throw error;
    }
  }
}
