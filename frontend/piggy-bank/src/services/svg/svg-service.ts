import { SVG, Svg, Container } from '@svgdotjs/svg.js';

// Types for debug points
interface ConnectionPoint {
  x: number;
  y: number;
}

interface DebugMarkerOptions {
  bodyHeadConnection: ConnectionPoint;
  headBodyConnection: ConnectionPoint;
  dx: number;
  dy: number;
}

// Keep track of log messages in module scope
const logMessages: string[] = [];

function log(message: string): void {
  console.log(message);
  logMessages.push(message);
  // Keep only the last 10 messages
  if (logMessages.length > 10) {
    logMessages.shift();
  }
}

function getLogMessages(): string[] {
  return [...logMessages];
}

function addDebugMarkers(
  container: Container,
  options: DebugMarkerOptions
): void {
  const { bodyHeadConnection, headBodyConnection, dx, dy } = options;

  // Create new markers
  const newMarkers = container.group().id('debug-markers');

  // Body connection point - GREEN
  newMarkers
    .circle(3)
    .center(bodyHeadConnection.x, bodyHeadConnection.y)
    .fill('#00ff00')
    .stroke({ color: '#000', width: 1 })
    .opacity(0.9);

  // Head connection point (transformed) - RED
  newMarkers
    .circle(3)
    .center(dx + headBodyConnection.x, dy + headBodyConnection.y)
    .fill('#ff0000')
    .stroke({ color: '#000', width: 1 })
    .opacity(0.9);

  // Ensure markers are on top
  newMarkers.front();
  log('Debug markers added');
}

function toggleDebug(
  drawing: Svg,
  debug: boolean,
  options: DebugMarkerOptions
): void {
  const mainContainer = drawing.findOne('#main-container');
  if (!mainContainer) {
    log('Main container not found for debug toggle');
    return;
  }

  // Remove any existing debug markers
  const debugMarkers = mainContainer.findOne('#debug-markers');
  if (debugMarkers) {
    debugMarkers.remove();
    log('Existing debug markers removed');
  }

  // Only add markers if debug mode is now enabled
  if (debug) {
    addDebugMarkers(mainContainer as Container, options);
    log('Debug mode enabled and markers added');
  } else {
    log('Debug mode disabled');
  }
}

function initializeSvgDrawing(
  container: HTMLDivElement,
  currentViewBox: string
): Svg {
  if (!container) throw new Error('Container element is required');

  try {
    const drawing = SVG().addTo(container).size('100%', '100%');
    drawing.viewbox(currentViewBox);
    drawing.group().id('main-container');
    log('Initialized SVG drawing with stable container');

    return drawing;
  } catch (error) {
    log(`Error initializing SVG drawing: ${error}`);
    throw error;
  }
}

async function fetchSvgContent(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(
        `Failed to fetch ${url}: ${response.status} ${response.statusText}`
      );
    }
    const text = await response.text();
    log(`Successfully fetched SVG from ${url}`);
    return text;
  } catch (error) {
    log(`Error fetching SVG: ${error}`);
    throw error;
  }
}

function parseSvgElementsToGroup(
  svgText: string,
  targetGroup: Container
): void {
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = svgText;
  const svgElement = tempDiv.querySelector('svg');

  if (!svgElement) {
    log('No SVG element found in content');
    return;
  }

  // Copy elements from the SVG
  Array.from(svgElement.childNodes).forEach((node) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const element = node as Element;
      // Process based on element type (path, circle, ellipse)
      processSvgElement(element, targetGroup);
    }
  });
}

function processSvgElement(element: Element, targetGroup: Container): void {
  const tagName = element.tagName.toLowerCase();

  if (tagName === 'path') {
    createPath(element, targetGroup);
  } else if (tagName === 'circle') {
    createCircle(element, targetGroup);
  } else if (tagName === 'ellipse') {
    createEllipse(element, targetGroup);
  }
}

function createPath(element: Element, targetGroup: Container) {
  const d = element.getAttribute('d') || '';
  const fill = element.getAttribute('fill') || '#FFB6C1';
  const strokeColor = element.getAttribute('stroke') || '#000';
  const strokeWidth = parseFloat(element.getAttribute('stroke-width') || '1');

  const path = targetGroup.path(d);
  path.fill(fill);
  path.stroke({ color: strokeColor, width: strokeWidth });

  return path;
}

function createCircle(element: Element, targetGroup: Container) {
  const radius = parseFloat(element.getAttribute('r') || '0');
  const cx = parseFloat(element.getAttribute('cx') || '0');
  const cy = parseFloat(element.getAttribute('cy') || '0');
  const fill = element.getAttribute('fill') || '#FFB6C1';
  const strokeColor = element.getAttribute('stroke') || 'none';
  const strokeWidth = parseFloat(element.getAttribute('stroke-width') || '1');
  const circle = targetGroup.circle(radius * 2);

  circle.move(cx - radius, cy - radius);
  circle.fill(fill);

  if (element.hasAttribute('stroke')) {
    circle.stroke({ color: strokeColor || '#000', width: strokeWidth });
  } else {
    circle.stroke('none');
  }
  return circle;
}

function createEllipse(element: Element, targetGroup: Container) {
  const rx = parseFloat(element.getAttribute('rx') || '0');
  const ry = parseFloat(element.getAttribute('ry') || '0');
  const cx = parseFloat(element.getAttribute('cx') || '0');
  const cy = parseFloat(element.getAttribute('cy') || '0');
  const fill = element.getAttribute('fill') || '#FFB6C1';
  const strokeColor = element.getAttribute('stroke') || 'none';
  const strokeWidth = parseFloat(element.getAttribute('stroke-width') || '1');

  const ellipse = targetGroup.ellipse(rx * 2, ry * 2);
  ellipse.move(cx - rx, cy - ry);
  ellipse.fill(fill);

  if (element.hasAttribute('stroke')) {
    ellipse.stroke({ color: strokeColor || '#000', width: strokeWidth });
  } else {
    ellipse.stroke('none');
  }
  return ellipse;
}

function calculateViewBox(pigGroup: Container, padding = 20): string {
  const bbox = pigGroup.bbox();
  return `${bbox.x - padding} ${bbox.y - padding} ${bbox.width + padding * 2} ${bbox.height + padding * 2}`;
}

function hasSignificantViewBoxChange(
  oldViewBox: string,
  newViewBox: string
): boolean {
  const oldParts = oldViewBox.split(' ').map(parseFloat);
  const newParts = newViewBox.split(' ').map(parseFloat);

  if (oldParts.length !== 4 || newParts.length !== 4) return true;

  // Check if any dimension changed by more than 10%
  for (let i = 0; i < 4; i++) {
    const oldVal = oldParts[i];
    const newVal = newParts[i];

    // For width and height (index 2 and 3)
    if (i >= 2) {
      if (Math.abs((newVal - oldVal) / oldVal) > 0.1) return true;
    }
    // For x and y position (index 0 and 1), use absolute difference
    else {
      if (Math.abs(newVal - oldVal) > 10) return true;
    }
  }

  return false;
}

function updateViewBoxIfNeeded(
  drawing: Svg,
  pigGroup: Container,
  currentViewBox: string
): string {
  try {
    const newViewBox = calculateViewBox(pigGroup);

    if (
      currentViewBox === '0 0 200 200' ||
      hasSignificantViewBoxChange(currentViewBox, newViewBox)
    ) {
      drawing.viewbox(newViewBox);
      log(`Updated viewBox: ${newViewBox}`);
      return newViewBox;
    } else {
      log('Kept current viewBox to prevent flicker');
      return currentViewBox;
    }
  } catch (error) {
    log(`Error calculating viewBox: ${error}`);
    return currentViewBox;
  }
}

async function renderPigPart(
  url: string,
  targetGroup: Container,
  groupId: string
): Promise<Container> {
  const svgContent = await fetchSvgContent(url);
  const partGroup = targetGroup.group().id(groupId);
  parseSvgElementsToGroup(svgContent, partGroup);
  return partGroup;
}

function positionPigParts(
  headGroup: Container,
  bodyHeadConnection: ConnectionPoint,
  headBodyConnection: ConnectionPoint
): void {
  const dx = bodyHeadConnection.x - headBodyConnection.x;
  const dy = bodyHeadConnection.y - headBodyConnection.y;
  headGroup.transform({ translateX: dx, translateY: dy });
}

async function buildCompletePig(
  drawing: Svg,
  bodyUrl: string,
  headUrl: string,
  bodyHeadConnection: ConnectionPoint,
  headBodyConnection: ConnectionPoint,
  debug: boolean = false
): Promise<{
  bodyGroup: Container;
  headGroup: Container;
  pigGroup: Container;
}> {
  // Get the main container
  const mainContainer = drawing.findOne('#main-container') as Container;
  if (!mainContainer) {
    throw new Error('Main container not found');
  }

  // Clear existing content
  mainContainer.clear();

  // Create the main pig group
  const pigGroup = mainContainer.group().id('pig-group');

  // Render body and head in parallel
  const [bodyGroup, headGroup] = await Promise.all([
    renderPigPart(bodyUrl, pigGroup, 'body-group'),
    renderPigPart(headUrl, pigGroup, 'head-group'),
  ]);

  // Position the head relative to body
  positionPigParts(headGroup, bodyHeadConnection, headBodyConnection);

  // Add debug markers if needed
  if (debug) {
    const dx = bodyHeadConnection.x - headBodyConnection.x;
    const dy = bodyHeadConnection.y - headBodyConnection.y;
    addDebugMarkers(pigGroup, {
      bodyHeadConnection,
      headBodyConnection,
      dx,
      dy,
    });
  }

  return { bodyGroup, headGroup, pigGroup };
}

export const svgService = {
  initializeSvgDrawing,
  fetchSvgContent,
  toggleDebug,
  getLogMessages,
  parseSvgElementsToGroup,
  updateViewBoxIfNeeded,
  buildCompletePig,
};

export type SvgService = typeof svgService;

export type { Svg }; // export the Svg type so consumers don't need to import svg.js
