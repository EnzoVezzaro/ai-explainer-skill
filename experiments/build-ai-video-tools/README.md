# Build AI ES video lab · KV cache

Unpublished, original 15-second vertical fixture. This experiment lives in Video Skill so the source and test can be reviewed without touching the Build AI ES production repository. It does not replace the canonical channel template or change a scheduled video.

The requested [GitTrend reel](https://www.instagram.com/reel/DhIId6zuAK8/) visibly shows [Doorless Explainer Video](https://github.com/doorlessai/explainer-video/tree/47369c4ae24036b039a5edf14ee260b03a516355). The test uses that project's real local renderer, not its channel-inspired presets. For the technical claim see [Transformers: How caching works](https://huggingface.co/docs/transformers/en/cache_explanation). The cards are illustrative labels, not a tokenizer trace.

| Tool | Observed result | Decision |
| --- | --- | --- |
| Doorless Explainer Video 4.0.0 | Rendered the original Spanish fixture to H.264/AAC at 1080 × 1920, 30 fps, 450 frames and 15.00 seconds. FFmpeg decoded the whole file. Five sampled frames were inspected at phone scale. | Keep as an optional local renderer for diagrams. This does not verify every preset, Three.js scene, or the advertised one-prompt workflow. |
| Cinetic Studio v3.0.0 | Ran the pinned local tempo analyzer on that same MP4. Pixel change was under 1% in 83.8% of comparisons; two particularly quiet windows were 5.6–7.0 s and 7.1–8.5 s. | Keep for editorial diagnostics. The central chart holds its composition too long for a motion showcase; animate how each K/V pair feeds the next calculation. The metric does not score quality. |
| macOS Spanish TTS + FFmpeg | Paulina synthesized a full take. Audio was padded, encoded and checked for speech intervals; caption beats were adjusted to the measured first/second/third sentence boundaries. | Local sandbox fallback only; does not replace the channel's voice. |
| Antigravity | Rechecked included Gemini quota: 0%, reset December 23 at 9:02 a.m. ET. No render attempt or spending. | Pending; separate low-poly retry already scheduled. |
| CUT v0.1.0 | Verified Apple Silicon DMG SHA-256, mounted read-only, verified arm64 binary/version and ran Gatekeeper assessment. Gatekeeper rejected the app. No bypass, launch, import or export. | Hold until a Gatekeeper-accepted build is available. |

## Reproduce just the renderer experiment

Review third-party code before using it. The tested route is a clean temporary checkout of Doorless at the revision above, with its locked dependencies installed via `npm ci --ignore-scripts --no-audit --no-fund` in that checkout. No plugin registration. Node 22, Chrome, FFmpeg and the local Spanish Paulina voice were used on macOS. Specify the Chrome binary via `CHROME_PATH` if needed. The wrapper enables the Chrome sandbox, blocks service workers, and allows only the fixture URL in its fresh browser context. It does not run the upstream publishing, repository-ingestion or voice workflows.

```sh
say -v Paulina -r 162 -o /tmp/buildai-voice.aiff 'Al generar el siguiente token, el modelo no empieza de cero. El caché KV guarda claves y valores de los tokens anteriores. Así las reutiliza, sin volver a calcularlas.'
ffmpeg -i /tmp/buildai-voice.aiff -af 'adelay=240,apad=whole_dur=15' -t 15 -ar 48000 /tmp/buildai-voice.wav
node render.mjs /path/to/reviewed/explainer-video /tmp/kv-cache.mp4 /tmp/buildai-voice.wav
ffmpeg -v error -xerror -i /tmp/kv-cache.mp4 -f null -
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration /tmp/kv-cache.mp4
```

Pacing was measured using only the local `tempo.py`/`study.py` path from the [Cinetic v3.0.0 release](https://github.com/Leonxlnx/cinetic/releases/tag/v3.0.0). Binary output and third-party bundle are intentionally untracked. Delivered test render SHA-256: `492348b3c44b16a428a32ec0a11ba84d437513ef7ef76eb9253fda9208660579`. Encoder builds may change this hash on a different machine.

Public-channel changes: none.
