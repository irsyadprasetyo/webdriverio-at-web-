import { Before, BeforeStep } from '@cucumber/cucumber';

const VIEWPORTS = {
  mweb: {
    width: Number(process.env.MWEB_WIDTH) || 390,
    height: Number(process.env.MWEB_HEIGHT) || 985,
    label: '📱 Running in Mobile Web mode',
  },
  desktop: {
    width: Number(process.env.DESKTOP_WIDTH) || 1920,
    height: Number(process.env.DESKTOP_HEIGHT) || 1080,
    label: '💻 Running in Desktop mode',
  },
};

BeforeStep(function (step) {
  console.log(`➡️ : ${step.pickleStep.keyword}${step.pickleStep.text}`);
});

Before(function (scenario) {
  // Get the tags and store them on the `this` context for the entire scenario
  this.tags = scenario.pickle.tags.map(t => t.name);

  const isMweb = this.tags.includes('@mweb') || this.tags.includes('@mobile.web');
  const viewport = isMweb ? VIEWPORTS.mweb : VIEWPORTS.desktop;

  console.log(viewport.label);
  browser.setWindowSize(viewport.width, viewport.height);
});