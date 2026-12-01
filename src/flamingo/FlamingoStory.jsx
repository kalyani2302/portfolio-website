import drinking from "./drinking.webp";
import "./story.css";

// The painting. SiteNav draws the matching piece inside the header.
export function StoryArt({ alt }) {
  return <img className="story__art" src={drinking} width="1168" height="885" alt={alt} />;
}

// The flamingo drinks at the left edge of the page. Its story starts at its beak, follows the curve
// of the water, and moves to the left edge of the page once the water ends. The layout is in story.css.
export default function FlamingoStory() {
  return (
    <section className="story">
      <h1 className="sr-only">Why the flamingo?</h1>
      <StoryArt alt="Watercolour of a flamingo standing on one leg in rippling water, bending down to drink." />
      <div className="story__text">
        <p>
          Hello there! <br />
          <em className="story__traveller">I'm a traveller.</em>
        </p>
        <p>
          {/* Beside the water the lines are short. &shy; marks where a long word can split on small screens. */}
          I spend my days wander&shy;ing across lands, flying over vast waters, explor&shy;ing un&shy;famil&shy;iar
          shores and finding new places to call home. Some&shy;times the journey is long, some&shy;times the weather
          takes an un&shy;expect&shy;ed turn, and some&shy;times I stumble upon the most beauti&shy;ful little
          dis&shy;cover&shy;ies along the way. But that's the beauty of travel&shy;ling — you never quite know what
          awaits <span className="story__ending">you at the next&nbsp;stop!</span>
        </p>
        <p>
          And I suppose Kalyani isn't very different from me. Her journeys, travel adventures, encounters with people
          and discoveries along the way often become little sparks of inspiration. A beautiful landscape, a local
          craft, an unfamiliar culture, a fleeting moment or even the smallest detail can find its way into her
          creative world.
        </p>
        <p>
          Some experiences turn into experiments, some grow into designs, and others become stories
          waiting to be&nbsp;told.
        </p>
        <p>
          And that's why I'm here! To take you through the many places, ideas and inspirations that have shaped her
          work. Ready to explore? Let's&nbsp;go!
        </p>
      </div>
    </section>
  );
}
