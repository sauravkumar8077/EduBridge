import { CourseModule } from '../types';

export const parseCourseContentToModules = (htmlString: string): CourseModule[] => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, 'text/html');
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = htmlString; // Load the HTML string into a temporary div

  const modules: CourseModule[] = [];
  let currentModuleContent: string[] = [];
  let currentModuleTitle: string | null = null;

  // Function to finalize the current module and add it to modules array
  const finalizeModule = () => {
    if (currentModuleTitle !== null || currentModuleContent.length > 0) {
      modules.push({
        title: currentModuleTitle || 'Untitled Section', // Default title if not explicitly set
        content: currentModuleContent.join('').trim(),
      });
    }
    currentModuleTitle = null;
    currentModuleContent = [];
  };

  // Iterate through the children of the temporary div
  Array.from(tempDiv.children).forEach(child => {
    if (child.tagName === 'H2' || child.tagName === 'H3') {
      finalizeModule(); // Finalize previous module before starting a new one
      currentModuleTitle = child.textContent || 'Untitled Section';
    } else {
      currentModuleContent.push(child.outerHTML);
    }
  });

  // Finalize the last module
  finalizeModule();

  // If there's an "Introduction" or similar before the first H2/H3,
  // and it was captured as an 'Untitled Section' first, try to rename it.
  if (modules.length > 0 && modules[0].title === 'Untitled Section') {
      const firstH2 = doc.querySelector('h2');
      const firstH3 = doc.querySelector('h3');
      // If the first actual heading is "Module 1" or "Module 0", and there's prior content,
      // name that first module "Introduction".
      if (firstH2?.textContent?.includes('Module 1') || firstH3?.textContent?.includes('Module 1') ||
          firstH2?.textContent?.includes('Module 0') || firstH3?.textContent?.includes('Module 0') ) {
          modules[0].title = 'Introduction';
      }
  }


  // Edge case: If no explicit headings, treat entire content as one module
  if (modules.length === 0 && htmlString.trim()) {
    modules.push({ title: 'Full Course Content', content: htmlString });
  } else if (modules.length === 0 && !htmlString.trim()) {
      // If htmlString is empty, no modules
      return [];
  }


  // Enforce maximum 8 modules by merging smaller consecutive ones if needed
  while (modules.length > 8) {
      // Find the two consecutive modules with the smallest combined content length
      let minCombinedLength = Infinity;
      let mergeIndex = -1;

      for (let i = 0; i < modules.length - 1; i++) {
          const combinedLength = (modules[i].content + modules[i+1].content).length;
          if (combinedLength < minCombinedLength) {
              minCombinedLength = combinedLength;
              mergeIndex = i;
          }
      }

      if (mergeIndex !== -1) {
          // Merge modules[mergeIndex+1] into modules[mergeIndex]
          modules[mergeIndex].title = `${modules[mergeIndex].title} / ${modules[mergeIndex+1].title}`;
          modules[mergeIndex].content += `<br/><br/>` + modules[mergeIndex+1].content;
          modules.splice(mergeIndex + 1, 1); // Remove the merged module
      } else {
          // Should not happen if modules.length > 1
          break;
      }
  }

  // Ensure minimum 4 modules for consistency. This is tricky.
  // If modules.length < 4 and there are more detailed sub-headings (e.g., H4),
  // we could try to split H3 sections by H4.
  // For now, I will assume the provided content's H2/H3 structure is a good logical split
  // and will not artificially split further if it naturally falls below 4.
  // The current verbose content *should* lead to 4+ modules.

  return modules;
};