import type {Locale, PortfolioProject} from '@/data/portfolio'

export function ProjectArtwork({project, locale}: {project: PortfolioProject; locale: Locale}) {
    return (
        <div className={'project-art project-art--' + project.visual} role="img" aria-label={project.imageAlt[locale]}>
            <div className="art-window">
                <div className="art-window-bar" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <strong>{project.title[locale]}</strong>
                    <span className="art-window-label">PROJECT / 0{project.visual === 'bmp24' ? '2' : project.visual === 'portfolio' ? '3' : '1'}</span>
                </div>
                {project.visual === 'wordsprint' && (
                    <div className="wordsprint-screen" aria-hidden="true">
                        <div className="game-status">
                            <span>STAGE 03 <i>·</i> B1 VOCABULARY</span>
                            <b>00:42</b>
                        </div>
                        <div className="word-card-grid">
                            <span>brisk</span>
                            <span className="word-card-active">vivid</span>
                            <span>lucid</span>
                        </div>
                        <div className="game-progress">
                            <span />
                        </div>
                        <p>Choose the closest meaning</p>
                    </div>
                )}
                {project.visual === 'bmp24' && (
                    <div className="bmp-screen" aria-hidden="true">
                        <div className="bmp-image bmp-image-before">
                            <span /><span /><span /><span /><span /><span /><span /><span /><span />
                        </div>
                        <div className="bmp-arrow">→</div>
                        <div className="bmp-image bmp-image-after">
                            <span /><span /><span /><span /><span /><span /><span /><span /><span />
                        </div>
                        <div className="bmp-caption"><b>TRANSFORM</b><span>rotate · scale · filter</span></div>
                    </div>
                )}
                {project.visual === 'portfolio' && (
                    <div className="portfolio-screen" aria-hidden="true">
                        <div className="portfolio-screen-nav"><b>XT.</b><span>WORK&nbsp;&nbsp; ABOUT&nbsp;&nbsp; CONTACT</span></div>
                        <p>SOFTWARE ENGINEER · HCMC</p>
                        <strong>Clear systems.<br />Thoughtful details.</strong>
                        <div className="portfolio-screen-cards"><span /><span /><span /></div>
                    </div>
                )}
            </div>
            <span className="art-caption" aria-hidden="true">DESIGN STUDY · {project.visual.toUpperCase()}</span>
        </div>
    )
}
