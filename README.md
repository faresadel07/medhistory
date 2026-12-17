<div align="center">

# MedHistory

### Clinical history taking, OSCE practice and an AI second opinion, for medical students.

![MedHistory](./docs/screenshot.png)

</div>

---

## Features

- **Structured history form** that walks through every section of a full patient history, in the order examiners expect
- **AI clinical report:** turns the history into a summary with a differential diagnosis and suggested investigations, streamed live
- **Case simulations:** realistic patient cases to practise on, from chest pain to recurrent abdominal pain
- **OSCE checklist** for self assessment during practice stations
- **Arabic and English** interface with full right to left support
- **Print and PDF export** of the final report

## AI

The report can be generated with Llama 3.3 70B through Groq or with Claude through
the Anthropic API. Each user brings their own key, which is kept only in their
browser and sent only to the chosen provider. The app has no backend and stores no
patient data.

## Engineering

| Layer | Choice |
| --- | --- |
| UI | React 19, TypeScript, Tailwind CSS v4, React Router |
| AI | Groq (Llama 3.3 70B), Anthropic Claude, streaming responses |
| Documents | html2pdf.js |
| Platform | Vite |

## Run locally

```bash
npm install
npm run dev
```

## Disclaimer

MedHistory is an educational tool. It does not provide medical advice and must not
be used for real clinical decisions.
