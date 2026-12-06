---
'@emotion/utils': patch
'@emotion/react': patch
'@emotion/styled': patch
---

Reuse serialized styles for a styled or css-prop component instance when its serialization inputs are shallow-equal. This avoids repeatedly invoking dynamic interpolation functions and recomputing class names during unrelated list rerenders while keeping the generated CSS and snapshots unchanged.
