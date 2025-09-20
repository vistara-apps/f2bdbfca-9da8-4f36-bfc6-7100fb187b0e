'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { User as UserIcon, Image, X } from 'lucide-react'

export function CreatePostInput() {
  const [content, setContent] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)
  const [isPosting, setIsPosting] = useState(false)

  const handleSubmit = async () => {
    if (!content.trim()) return

    setIsPosting(true)
    try {
      // Handle post creation
      console.log('Creating post:', { content, imageUrl })

      // Reset form
      setContent('')
      setImageUrl('')
      setIsExpanded(false)
    } catch (error) {
      console.error('Failed to create post:', error)
    } finally {
      setIsPosting(false)
    }
  }

  const handleImageUpload = () => {
    // Handle image upload logic
    console.log('Upload image')
    // In a real app, this would open a file picker or image upload modal
  }

  return (
    <div className="card">
      <div className="flex items-start space-x-3">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
          <UserIcon className="w-5 h-5 text-text-primary" />
        </div>

        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder="Share your nohejbal thoughts..."
            className="w-full bg-transparent text-text-primary placeholder-text-secondary focus:outline-none resize-none"
            rows={isExpanded ? 3 : 1}
          />

          {isExpanded && (
            <div className="mt-3 space-y-3">
              {imageUrl && (
                <div className="relative">
                  <img
                    src={imageUrl}
                    alt="Post image"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <button
                    onClick={() => setImageUrl('')}
                    className="absolute top-2 right-2 w-6 h-6 bg-surface/80 rounded-full flex items-center justify-center hover:bg-surface"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between">
                <button
                  onClick={handleImageUpload}
                  className="flex items-center space-x-2 px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-surface/80 rounded-md transition-colors"
                >
                  <Image className="w-4 h-4" />
                  <span className="text-sm">Add Image</span>
                </button>

                <div className="flex space-x-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setIsExpanded(false)
                      setContent('')
                      setImageUrl('')
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleSubmit}
                    disabled={!content.trim() || isPosting}
                    loading={isPosting}
                  >
                    Post
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

