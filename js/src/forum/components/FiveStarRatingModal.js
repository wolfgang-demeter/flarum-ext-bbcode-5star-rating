import app from 'flarum/forum/app';
import Modal from 'flarum/common/components/Modal';
import Button from 'flarum/common/components/Button';
import Icon from 'flarum/common/components/Icon';

/**
 * Ratings from 0 to 10, i.e. 0 to 5 stars in half-star increments.
 */
const RATINGS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/**
 * Icon classes for the five stars of a rating, must match the XSL template in extend.php.
 */
export function starIcons(rating) {
  return [1, 2, 3, 4, 5].map((star) => {
    if (rating >= star * 2) return 'fas fa-star';
    if (rating === star * 2 - 1) return 'fas fa-star-half-stroke';
    return 'far fa-star';
  });
}

export default class FiveStarRatingModal extends Modal {
  className() {
    return 'bbcode-fivestar-rating-modal';
  }

  title() {
    return app.translator.trans('flarum-ext-bbcode-5star-rating.forum.modal.headline');
  }

  content() {
    return (
      <div className="Modal-body">
        <div className="bbcode-fivestar-rating-buttons">
          {RATINGS.map((rating) => (
            <Button onclick={this.onSelect.bind(this, rating)} className="Button hasIcon">
              <span className="icons">
                {starIcons(rating).map((icon) => (
                  <Icon name={icon} noStyleOverride />
                ))}
              </span>
              <span className="text">{app.translator.trans(`flarum-ext-bbcode-5star-rating.forum.modal.stars_${rating}`)}</span>
            </Button>
          ))}
        </div>

        <Button onclick={this.hide.bind(this)} className="Button">
          {app.translator.trans('flarum-ext-bbcode-5star-rating.forum.modal.cancel')}
        </Button>
      </div>
    );
  }

  /**
   * Add selected five star rating to composer
   */
  onSelect(rating) {
    this.hide();
    app.composer.editor.insertAtCursor('[fivestar rating=' + parseInt(rating) + ']\n');
  }
}
