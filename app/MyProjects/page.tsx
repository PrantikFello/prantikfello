import GlyphRing from "@/components/GlyphRing";
import { ProjectList } from "@/my_compositions/projects/projectList";
import projects from "@/public/josn/projectsData.json";

const PAGE_CONFIG = {
    maxWidthClass: "max-w-8xl",
    ringOpacityClass: "opacity-100",
} as const;

export default function ProjectsPage() {
    return (
        <div className="relative flex min-h-full w-full flex-col justify-center p-(--adaptive-padding)">
            <div
                aria-hidden="true"
                className={`pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden ${PAGE_CONFIG.ringOpacityClass}`}
            >
                <div className="h-[min(80vw,640px)] w-[min(80vw,640px)]">
                    <GlyphRing />
                </div>
            </div>

            <div className={`relative z-10 mx-auto w-full ${PAGE_CONFIG.maxWidthClass}`}>
                <header className="mb-6">
                    <h1 className="text-xl font-bold text-beta">Projects &amp; Artifacts</h1>
                    <p className="text-xs text-beta-5">
                        Showing {projects.length} repositories and releases
                    </p>
                </header>

                <ProjectList projects={projects} />
            </div>
        </div>
    );
}