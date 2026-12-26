---
title: "Loading and readiness"
description: "Wait for Loader and the smart component base, load and create elements on demand, define a project component, or access a component set’s API."
---

# Loading and readiness

SIMAI Framework loads in stages: Core, Loader, the smart component base, and the components themselves. Use these functions to find out when a stage is ready or load something the page does not have yet.

- [Loader readiness](/en/guide/functions/loading/ready/) waits for Loader to start.
- [On-demand loading](/en/guide/functions/loading/loader/) loads elements missing from the markup and watches a region for new components.
- [Wait for an element](/en/guide/functions/loading/when-defined/) waits for the definition of a tag already on the page.
- [Create an element](/en/guide/functions/loading/create/) creates a component element from a script.
- [Load the smart component base](/en/guide/functions/loading/smart-base/) makes the base available on pages without smart elements.
- [Define a smart component](/en/guide/functions/loading/smart/) uses the base class and template helpers for a project component.
- [Component set API](/en/guide/functions/loading/package/) provides access to a set’s exported functions.
