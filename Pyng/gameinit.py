import pygame

pygame.init()

screen_width, screen_height = 500,500 

screen = pygame.display.set_mode((screen_width,screen_height))

clock = pygame.time.Clock()

__all__ = ["pygame","screen_width","screen_height","screen","clock"]