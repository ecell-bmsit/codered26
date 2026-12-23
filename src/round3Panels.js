export const round3Panels = [301, 302, 303, 304, 305, 308, 309].map((room, index) => ({
  id: `round3-panel-${index + 1}`,
  title: `Panel ${index + 1}`,
  room,
}))

export const round3PanelIds = round3Panels.map((panel) => panel.id)
