import { SOPStep } from '../types';

export const sopData: SOPStep[] = [
  {
    id: 'brand',
    order: 1,
    title: 'Know the Client’s Brand',
    description: 'Before you start it’s helpful to know the brand elements & attitude of the client for whom you’re making this document.',
    sizes: ['small', 'medium', 'large'],
    subsections: [
      {
        id: 'brand-main',
        checklist: [
          { id: 'brand-1', text: 'If you already have it, great! Start there. If the brand is ugly or less developed, ask if there is any wiggle room in colors, styles, or fonts.', required: true },
          { id: 'brand-2', text: 'If you need to determine it, do that. (It will be a separate project in ClickUp.)', required: true }
        ]
      }
    ]
  },
  {
    id: 'organize-content',
    order: 2,
    title: 'Organize the Content',
    description: 'Filter your decisions through the eyes of the target audience.',
    sizes: ['large'],
    subsections: [
      {
        id: 'organize-main',
        checklist: [
          { id: 'org-1', text: 'If the content organization isn’t set in stone, look at all the content and determine the most intuitive order.', required: true },
          { id: 'org-2', text: 'Make a spreadsheet detailing the content organization. This will be your “Bible” as you move forward.', required: true }
        ]
      }
    ]
  },
  {
    id: 'sample-layouts',
    order: 3,
    title: 'Build sample layouts',
    description: 'Sketch first, always! Then digital.',
    sizes: ['medium', 'large'],
    subsections: [
      {
        id: 'sample-main',
        checklist: [
          { id: 'sample-1', text: 'If the content organization isn’t set in stone, look at all the content and determine the most intuitive order. Filter your decisions through the eyes of the target audience.', required: true, sizes: ['medium'] },
          { id: 'sample-2', text: 'If required, make a few sample spreads or pages that represent the different content within the piece. Don’t worry about setting paragraph or character styles here—keep it loose. You need to feel the freedom to experiment.', required: true },
          { id: 'sample-3', text: 'Once your sample pages & spreads are approved internally and by the client, proceed.', required: true, sizes: ['medium'] }
        ]
      }
    ]
  },
  {
    id: 'layout-small',
    order: 4,
    title: 'Determine Your Layout',
    description: 'Sketch first, always! Then digital.',
    sizes: ['small'],
    subsections: [
      {
        id: 'layout-sm-main',
        checklist: [
          { id: 'layout-sm-1', text: 'If the content organization isn’t set in stone, look at all the content and determine the most intuitive order. Filter your decisions through the eyes of the target audience.', required: true }
        ]
      }
    ]
  },
  {
    id: 'file-structure',
    order: 5,
    title: 'Determine Your File Structure',
    description: 'Use the Cb project folder structure.',
    descriptions: {
      small: ''
    },
    sizes: ['small', 'medium', 'large'],
    subsections: [
      {
        id: 'file-struct-sm',
        sizes: ['small'],
        checklist: [
          { id: 'fs-sm-1', text: 'Use the Cb project folder structure.', required: true }
        ]
      },
      {
        id: 'file-struct-ml',
        sizes: ['medium', 'large'],
        checklist: [
          { id: 'fs-1', text: 'Use the Cb project folder structure.', required: true, sizes: ['large'] },
          { id: 'fs-2', text: 'InDesign is the best choice for large text-heavy CMYK documents.', required: true },
          { id: 'fs-3', text: 'Decide if you are going to use an INDD Book or not. If the document is over 80 pages with lots of images and multiple sections, use a book structure.', required: true, sizes: ['large'] }
        ]
      }
    ]
  },
  {
    id: 'pagination',
    order: 6,
    title: 'Create Your Pagination Document(s)',
    description: 'These are unpolished documents that translate your "Bible" spreadsheet into working INDD files. Content only—aesthetic is not important here.',
    descriptions: {
      medium: 'These are unpolished documents that translate the project copy into working INDD files. Content only—aesthetic is not important here.'
    },
    sizes: ['medium', 'large'],
    subsections: [
      {
        id: 'pag-main',
        checklist: [
          { id: 'pag-1', text: 'Store these in the project’s SOURCE folder.', required: true, sizes: ['medium'] },
          { id: 'pag-2', text: 'They should contain the correct number of Book Sections and pages, with titles, subtitles, and one or more text boxes on each page indicating that page’s content. Think of them like wireframes for a website.', required: true, sizes: ['large'] },
          { id: 'pag-2-med', text: 'They should contain all of the copy in a logical order. Think of them like wireframes for a website.', required: true, sizes: ['medium'] },
          { id: 'pag-3', text: 'If you are building an INDD book, they should be numbered in order and stored in the SOURCE folder.', required: true, sizes: ['large'] }
        ]
      }
    ]
  },
  {
    id: 'add-styles',
    order: 7,
    title: 'Add Styles',
    description: 'This is the most important part of the project. It will take longer than you want. It will feel like investing a lot of time without making any measurable progress, but you will earn that time back later.',
    sizes: ['medium', 'large'],
    subsections: [
      {
        id: 'styles-main',
        checklist: [
          { 
            id: 'st-1', 
            text: 'Set up as many styles as you can, based on the sample pages that were approved.', 
            required: true,
            subItems: [
              { id: 'st-2', text: 'Parent pages', required: true },
              { id: 'st-3', text: 'Layout Grids', required: true },
              { id: 'st-4', text: 'Paragraph Styles - grouped by Title and Body. There will likely be others for folios and misc. styles.', required: true },
              { id: 'st-5', text: 'Character Styles - grouped by color and weight/italics.', required: true },
              { id: 'st-6', text: 'Object & Table Styles - as needed.', required: true },
              { id: 'st-7', text: 'GREP Styles - to remove runts, orphans, etc.', required: true },
              { id: 'st-8', text: 'Color swatches - delete IND’s base swatches and add the client’s brand color swatches.', required: true }
            ]
          },
          { id: 'st-9', text: 'If you are building an INDD Book, use the first document as your Style Source.', required: true, sizes: ['large'] }
        ]
      }
    ],
    tips: [
      'Nested parent pages are incredibly helpful if you want one grid system on a variety of different parent page layouts.',
      'If you have page background colors, set a rectangle in the background color on EACH PAGE, not across each spread.',
      'Remember to make all of your new styles, color changes, etc, in the style source document and then sync!'
    ]
  },
  {
    id: 'build-doc',
    order: 8,
    title: 'Build The Document',
    description: 'This will feel like trying to get a semi up to 60mph. But once you get there you will make back all the time you feel like you wasted earlier.',
    descriptions: {
      small: '',
      medium: ''
    },
    sizes: ['small', 'medium', 'large'],
    subsections: [
      {
        id: 'build-main',
        checklist: [
          { id: 'build-sm-1', text: 'Add styles as you go—paragraph, character, GREP, etc. This will make universal changes easier as you proceed through the project.', required: true, sizes: ['small'] },
          { id: 'build-sm-2', text: 'Clean As You Go—delete unused styles, swatches, & elements. A neat document = a neat mind = less mistakes.', required: true },
          { id: 'build-sm-3', text: 'Make dated folders in the “Review” parent folder as you go. This will make it easy to track iterations.', required: true },
          { id: 'build-ml-1', text: 'Sync your book regularly! This will not only keep the documents aligned but help you remember to make changes in the right place.', required: true, sizes: ['large'] },
          { id: 'build-ml-2', text: 'Use scripts to automate annoying repetitive things. Find existing scripts online or write them with AI.', required: true, sizes: ['medium', 'large'] }
        ]
      }
    ],
    tipsBySize: {
      medium: [
        'Don’t go too large-scale with scripts unless you are extremely confident.',
        'Script problem-solving examples: fraction glyphs, dimension ordering (WxLxH), simultaneous image resizing.'
      ],
      large: [
        'Don’t go too large-scale with scripts unless you are extremely confident.',
        'Script problem-solving examples: fraction glyphs, dimension ordering (WxLxH), simultaneous image resizing.'
      ]
    }
  },
  {
    id: 'prep-print',
    order: 9,
    title: 'Prep The Document For Print',
    description: 'Once the document is approved for print, it should be proofread by a human being.',
    descriptions: {
      medium: '',
      large: ''
    },
    sizes: ['small', 'medium', 'large'],
    subsections: [
      {
        id: 'prep-main',
        checklist: [
          { id: 'p-1', text: 'Once the document is approved for print, it should be proofread by a human being.', required: true },
          { id: 'p-2', text: 'Clean up your files: Delete unused swatches and elements.', required: true },
          { id: 'p-3', text: 'Crop elements more or less to the document bleed.', required: true }
        ]
      }
    ]
  },
  {
    id: 'export-print',
    order: 10,
    title: 'Export The Document For Print',
    description: 'Make sure you know your requirements before you export.',
    descriptions: {
      large: ''
    },
    sizes: ['small', 'medium', 'large'],
    subsections: [
      {
        id: 'export-main',
        checklist: [
          { id: 'ex-1', text: 'What bleeds are required?', required: true },
          { id: 'ex-2', text: 'Does the printer need a packaged file or a PDF?', required: true },
          { id: 'ex-3', text: 'If a PDF, do they need spreads or individual pages?', required: true },
          { id: 'ex-4', text: 'Run a preflight check to make sure all of your images are appropriately high-res.', required: true }
        ]
      }
    ],
    tips: [
      'If they need individual pages, this can be accomplished by: Manually Splitting, Finding/coding a script, or exporting as pages if there are no overlapping seam elements.'
    ]
  },
  {
    id: 'send-print',
    order: 11,
    title: 'Send It Off To Print',
    description: 'Post it on Clickup and stay tuned in case there are final changes!',
    descriptions: {
      small: '',
      medium: '',
      large: ''
    },
    sizes: ['small', 'medium', 'large'],
    subsections: [
      {
        id: 'send-main',
        checklist: [
          { id: 's-1', text: 'Post it on Clickup (or Dropbox link for large files) and stay tuned in case there are final changes!', required: true },
          { id: 's-2', text: 'If you think it will be helpful, ask to be CC’d on communications with the printer.', required: true }
        ]
      }
    ]
  },
  {
    id: 'final-files',
    order: 12,
    title: 'Make Your Final Files',
    description: 'Once the file is sent off for print:',
    descriptions: {
      small: '',
      medium: '',
      large: ''
    },
    sizes: ['small', 'medium', 'large'],
    subsections: [
      {
        id: 'final-main',
        checklist: [
          { id: 'f-1', text: 'Package everything and put it in the “FINAL” folder on Dropbox.', required: true },
          { id: 'f-2', text: 'Make any lower-res PDFs that will be required.', required: true },
          { id: 'f-3', text: 'Message your PM and say thanks for all their work.', required: true },
          { id: 'f-4', text: 'Once you are POSITIVE IT IS DONE: set the whole project to “online only” in Dropbox.', required: true }
        ]
      }
    ]
  }
];
