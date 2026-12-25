# Почетна страница (нов дизајн)

`app/page.tsx` ја прикажува оваа верзија на `/`. Стариот дизајн е зачуван во `app/_original/page.tsx` (не е јавно достапен).

- Враќање на стариот дизајн: во `app/page.tsx` сменете `"./v2/HomeV2"` во `"./_original/page"`.
- Старата 404 страница е во `app/_original/not-found.tsx`; за враќање копирајте ја содржината во `app/not-found.tsx` и сменете `"../Components/` во `"./Components/`.
- Фонтовите, менито и футерот се во `Shell.tsx`.
- Цените, видеата, логоата и прашањата се во `app/Components/VideoLanding/data.ts` и важат за двете верзии.
