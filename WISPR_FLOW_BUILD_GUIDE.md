# LookAte Civic Voice

## Wispr Flow positioning

Wispr Flow is the voice-first input layer for this hackathon. It converts natural speech into clean text wherever the user can type, including web forms and AI tools. LookAte Civic Voice applies civic intelligence after the speech is captured.

The product does not pretend that Wispr is a government API or a hidden backend integration. The demo should clearly show the voice-to-text handoff:

```text
Citizen speaks naturally
        ↓
Wispr Flow / voice input produces a clean transcript
        ↓
LookAte shows the transcript for confirmation
        ↓
Azure AI classifies issue, risk and evidence match
        ↓
GPS and map pin identify the location
        ↓
Citizen confirms the report
        ↓
LookAte routes and tracks the civic incident
```

## Recommended demo

Speak in a mixed-language example:

> “ಇಲ್ಲಿ ದೊಡ್ಡ pothole ಇದೆ, bikes ಗೆ ತುಂಬಾ dangerous.”

Show the cleaned transcript:

> “There is a large pothole here. It is dangerous for two-wheelers.”

Then demonstrate:

1. The transcript appears in the Civic AI screen.
2. The user attaches a photo.
3. The app captures GPS or asks for a map pin.
4. Azure AI identifies the issue and risk.
5. The preview shows issue, risk, confidence and evidence match.
6. The citizen selects Confirm & Send.
7. The app generates a state-aware incident number.
8. The incident appears on the map and the citizen receives the tracking update.

## Important implementation note

Wispr Flow is designed to type wherever the cursor is, so it can be used to voice the hackathon activities and demonstrate the voice-first product. The current web prototype also includes browser microphone input so the final civic flow works inside the application. Do not claim a direct Wispr API integration unless the hackathon provides a separate integration API.

## Round 1 story

### Idea

People across India see civic problems but struggle to fill forms or identify the right authority. LookAte Civic Voice lets them speak in their own language, attach evidence, confirm the AI-generated report and track the response.

### Prompt

The prototype must handle accents, pauses, filler words, corrections and mixed-language speech. It must show the transcript, ask for confirmation, compare speech with photos, resolve location, classify risk and stop before submission when confidence is low.

### Impact

Measure time to create a complete report, transcript confirmation rate, location accuracy, classification accuracy, correct department routing, WhatsApp delivery and incident acknowledgement.
