# Epsil first-use session

Allow five minutes per visitor. Use one fresh session sheet per person. Start at the top of the Epsil landing page with the original example and no URL fragment. Record the build or commit so that you can compare sessions on the same version. For a remote session, give the visitor control of the shared browser or use a preview they can open themselves.

## Read aloud

“Imagine you have a circle with radius 3. Use Epsil to find its exact area. Tell me when you have an answer, and show me where you got it. As you go, say what you’re looking for.”

## Observe

Let the visitor choose their route. Record their first action and their own words at the first hesitation. If they go quiet, ask “What are you looking for?” If they ask for help, note what they tried first and record the hint you gave. Stop when they show their result or choose to give up.

| Observation | Session notes |
| --- | --- |
| Anonymous session ID, device and input method | |
| Build or commit shown | |
| Previous Epsil experience | |
| First action after hearing the task | |
| Route to a runnable editor | |
| First hesitation and what was visible | |
| Expression entered and result identified | |
| Time to first run and to answer | |
| Outcome — independent, assisted, or unfinished | |
| Exact words worth remembering | |

## Moderator reference

The landing example defines `area(r)`. Changing its last line to `area(3)` returns `9Pi`, or 9π. Count any independently run Epsil expression yielding the exact area as a success. Record the route separately. A visitor who succeeds through the main playground has completed the task. If they give an approximate decimal, ask “How would you report that as an exact value?” Record that prompt.

After the task, ask “What, if anything, would you change about that experience?” If they used the animation link, ask “What did you expect to find when you followed it?” Keep the suspected scroll issue out of the briefing so visitors can surface it themselves.

After three sessions, compare the first hesitation across participants and devices. Report observed counts and one concrete example for any proposed change.

## Automated walkthrough before the sessions

On commit `ce3a170`, following **Try this example** focused the editor. Running `area(3)` returned `9Pi` at all three viewport sizes. At 1280 × 800, the navigation covered the inline `area(3)` hint after the jump. At 390 × 844 and 320 × 568, the hint was partly above the viewport. Watch for visitors scrolling back or asking what to change. Record what they actually do.
