# Keyflow

A personal English typing trainer for a US QWERTY keyboard. Open dist/index.html in a browser, or serve dist on a static web host. There is no build step. For a local server, run this from the project folder and visit http://localhost:8080.

```sh
python -m http.server 8080 --directory dist
```

## Practice

Set the baseline, target and goal date in Settings. The default goal is 40 to 100 WPM by the end of the month of your first visit. Start typing to begin a timed round. Backspace moves back, Esc starts a fresh round, and the expand icon toggles focus mode. Unfinished rounds do not affect your history.

Adaptive practice uses missed letters and within-word pairs from completed rounds. The generator increases the frequency of words containing these sequences. Correct repetitions reduce their weights. Choose Practice mistakes after a round for a more concentrated drill. Words gives a mix of English words independent of your history. Quotes adds punctuation and capitalization using original sentences.

Speed is the number of correct characters remaining, including spaces, divided by five and by elapsed minutes. Accuracy counts correct attempts divided by all character attempts, even after you correct a mistake. Backspaces are excluded. The goal bar shows your starting speed until your first round and then averages up to five recent completed rounds.

Settings, performance and letter statistics are stored in localStorage for the current browser and site address. Clearing site data clears your history. The app sends no typing data to a server.

