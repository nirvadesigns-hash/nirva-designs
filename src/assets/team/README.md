# Team photos

Drop portraits here, then wire each one up in `src/pages/studio.astro`:

```astro
import nigamImg from '../assets/team/nigam-parikh.jpg';
...
<Portrait name={site.founder.name} role={site.founder.role} src={nigamImg} />
```

Until a photo is supplied, `Portrait.astro` shows the person's initials on a
tinted surface. It never substitutes a stock face for a real colleague.

Portrait orientation, 4:5, at least 1000px wide. Suggested filenames:
  nigam-parikh.jpg
  vaidehi-patel.jpg
  riya-sharma.jpg
