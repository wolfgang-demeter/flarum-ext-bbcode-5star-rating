import app from 'flarum/forum/app';
import { extend } from 'flarum/common/extend';
import TextEditor from 'flarum/common/components/TextEditor';
import FiveStarRatingButton from './components/FiveStarRatingButton';

app.initializers.add('wolfgang-demeter-bbcode-5star-rating', () => {
  extend(TextEditor.prototype, 'toolbarItems', function (items) {
    items.add('fivestar-rating', <FiveStarRatingButton />, -1);
  });
});
