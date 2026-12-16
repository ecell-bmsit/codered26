import TrackIndexList from './TrackIndexList.jsx'
import { mainResultTracks, resultRounds, getResultsLinkForTrack } from './resultsData.js'
import './track-detail.css'
import './track-problems.css'

export default function ResultsPage({ round, onNavigate }) {
  const follow = (page) => (event) => {
    if (!onNavigate || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate(page)
  }

  return (
    <div className="track-detail ps-index results-page">
      <div className="ps-container">
        <div className="ps-breadcrumb results-breadcrumb">
          {round ? (
            <a className="td-back" href="/results" onClick={follow('results')}>
              <span aria-hidden="true">←</span> Select Round
            </a>
          ) : (
            <a className="td-back" href="/" onClick={follow('home')}>
              <span aria-hidden="true">←</span> Back to Home
            </a>
          )}
          <span className="ps-breadcrumb-separator" aria-hidden="true">/</span>
          <a className="ps-parent-link" href="/tracks" onClick={follow('tracks')}>
            Explore tracks
          </a>
        </div>

        <header className="ps-header results-hub-header">
          <div className="ps-heading-copy">
            {round && <p className="ps-category">Results / {round.title}</p>}
            <h1>{round ? 'Track Results' : 'Select Round'}</h1>
          </div>
        </header>

        {round ? (
          <TrackIndexList entries={mainResultTracks.map((track) => ({
            ...getResultsLinkForTrack(track, round.id), numeral: track.numeral, title: track.title, titleId: `results-title-${track.slug}`,
          }))} heading={`${round.title} results by track`} headingId="results-tracks-heading" onNavigate={onNavigate} />
        ) : (
          <TrackIndexList entries={resultRounds.map((entry) => ({
            path: entry.path, page: entry.page, numeral: entry.numeral, title: entry.title, titleId: `results-round-${entry.id}`,
          }))} heading="Results by round" headingId="results-rounds-heading" onNavigate={onNavigate} />
        )}
      </div>
    </div>
  )
}
