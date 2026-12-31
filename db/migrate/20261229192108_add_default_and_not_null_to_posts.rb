# frozen_string_literal: true

class AddDefaultAndNotNullToPosts < ActiveRecord::Migration[8.0]
  def change
    change_column_null :posts, :title, false

    change_column_null :posts, :description, false

    change_column_null :posts, :upvotes, false
    change_column_default :posts, :upvotes, from: nil, to: 0

    change_column_null :posts, :downvotes, false
    change_column_default :posts, :downvotes, from: nil, to: 0

    change_column_default :posts, :is_bloggable, from: nil, to: false
  end
end
