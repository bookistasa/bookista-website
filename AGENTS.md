<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Display client logos in a static, wrapping layout with uniform slots so all brands remain visible without animation gaps in either language.
- Mount consent and advertising measurement once in the root layout so all existing and future routes share privacy controls.
- Keep LinkedIn in an opaque-origin sandbox, send only sanitized page URLs after advertising permission, and remove the frame on withdrawal so vendor code cannot inspect forms or continue running after rejection.
- Keep form logic that stores answers, sends notification email or calls AI in `*.server.ts` helpers loaded inside server-function handlers, so keys and privileged database access never reach the browser.
- Keep the /feedback language default (a `beforeLoad` redirect that adds `lang=en`) and its motion CSS (`src/styles/feedback.css`, linked from the route head) inside that route, so shared language handling and other pages stay untouched.
