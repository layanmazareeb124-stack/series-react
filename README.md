# SeriesHub

SeriesHub is a React app for browsing TV series. You can filter and sort the catalog, save series, and vote for episodes.

## How to run

```bash
npm install
npm run dev
```

## Assignment answers

### 1. Why did the vote count change in the console but stay at zero on the button?

The click handler updated a local variable, so the console showed the new value. Changing a local variable does not tell React to render the component again. With `useState`, React keeps the vote count between renders, and calling `setVotes` updates the number shown on the button.

### 2. What key did I use in `SeriesList`, and why?

I used `item.id` as the key because every series has a unique ID. The ID stays the same when the list is sorted or filtered. An array index can refer to a different series after the order changes, which can cause React to associate a card's state with the wrong series.

### 3. Why did I sort a copy of the array?

The `sort()` method changes the array it runs on. I copied the list with `[...filteredSeries]` before sorting so that the original catalog order stayed intact. If I sorted `series` directly, turning off the sort button would not bring back the original order.