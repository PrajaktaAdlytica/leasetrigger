# LeaseTrigger design notes

## Logo and mark

The storefront arch and turning lease page connect the two kinds of evidence that are reviewed in LeaseTrigger. The two shapes hold apart in the single-color version. The wordmark uses outlines from Newsreader with spacing fitted for the lockup. Evergreen is the main ink. Muted brass identifies the turned page on cream, with a lighter brass on evergreen. The main site uses the primary wordmark in the header, the reverse mark in the footer, and a dedicated 16 and 32 px favicon.

The hinged arch was chosen for the site because it connects the property and the record in one silhouette. The folded folio emphasizes the lease document. The open seal emphasizes the review decision and its exceptions. Both studies are available as separate vector assets.

- Liberty’s design uses lettering drawn from the store entrance. That informed the decision to start with the storefront itself. [Pentagram · Liberty](https://www.pentagram.com/work/liberty)
- Avion Riverwalk pairs custom Didone lettering with original illustrations. That informed the editorial character of the wordmark and the hand-shaped symbol. [Span · Avion Riverwalk](https://span.studio/projects/avion-riverwalk)
- One Wall Street carries the building’s details into a serif wordmark and monogram. The approach informed the relation between the property story and the brand mark. [Pentagram · One Wall Street](https://www.pentagram.com/work/one-wall-street)
- SeekOut uses a separate symbol for constraints such as favicons. LeaseTrigger likewise uses its standalone motif in the browser tab. [Pentagram · SeekOut](https://www.pentagram.com/work/seekout)
- The base lettering is Newsreader. The delivered wordmark is outlined. [Google Fonts · Newsreader source and license](https://github.com/google/fonts/tree/main/ofl/newsreader)

## Hover and motion

- Lists, menus and controls give quick color, border or icon feedback. Buttons use a 145 ms state transition. Keyboard focus has a visible outline. [Atlassian · Motion](https://atlassian.design/foundations/motion)
- Cards that lead somewhere gain a 3 px lift, soft shadow and brass border on a fine pointer. Their links stay visible on touch. The selected state remains identifiable independently of hover. [Google Chrome · Natural interactions](https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/natural-interactions) · [Material Design · Applying states](https://m3.material.io/foundations/interaction/states/applying-states)
- Directional entrances play on downward and upward re-entry. The existing pinned storefront, site plan and evidence gallery still control their own motion. The responsive treatment uses shorter travel on narrow screens, and reduced-motion preferences remove entrance movement. [W3C · Reduced motion example](https://www.w3.org/WAI/WCAG21/working-examples/css-reduced-motion-query/)
