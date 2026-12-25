# Vanesa Suing Aravena — Portfolio

A responsive static portfolio of projects and representations hosted on GitHub Pages.

- Home: selected work and professional profile.
- Drawings: model-derived floor plan, site plan and elevation studies from the supplied El Portal IFC export.
- 3D Models: interactive exterior models of El Portal Multifamily, Casa Águila Mora and Casa Patio, compressed as glTF with Draco. El Portal includes embedded colour and normal textures, paved paths and planted outdoor seating areas. A project selector switches the model and preview. Hold and drag to orbit, or use the 90° controls. The camera stays centered, with panning, zoom and tap-to-recenter disabled.
- Visualisation: ten Blender-rendered 360° panoramas, project imagery including the garden, two bedrooms and bathroom, and the architectural film.

To add another exterior project, prepare a compressed GLB containing the exterior shell and a WebP preview, place them in assets/models, add the project record in models.js, and add its selector button in models.html. Omit interior furnishings from exterior models. Add curated exterior renders as WebP files under assets/models/views/<project>, then add their titles, captions, alt text and image aspect ratio to the project record in models.js. The rendered-views gallery and image dialog are generated from that record.

The site uses relative URLs and requires no server or build step. Publish the repository root from the main branch. To preview locally, run a static HTTP server in the repository root.

## Visual identity

The portfolio uses graphite (#242628), neutral gray (#eaeae8) and paper gray (#f4f4f2). Signature orange (#ff7b00) outlines white contact controls and highlights small accents. Headings use #d75f00 for large orange text and #a74c00 for smaller orange text on gray.

## Credits

Project model, imagery and architectural visualisation: Vanesa Suing Aravena.
The panorama viewer is Pannellum 2.5.6 (MIT).
The model viewer is Google model-viewer 4.1.0 (Apache 2.0), with Draco 1.5.7 decoders (Apache 2.0).
DM Sans is locally hosted under the SIL Open Font License.
